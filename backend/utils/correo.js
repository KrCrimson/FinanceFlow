/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/utils/correo.js
 * Capa / módulo ...: Backend · Utilidad
 * Función .........: Envía un correo por Brevo, Resend o Gmail, en ese orden.
 * Lo usan .........: backend/services/usuarios.service.js (recuperar contraseña)
 *                    backend/controllers/reclamos.controller.js (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const nodemailer = require('nodemailer');

const crearTransporteGmail = () => nodemailer.createTransport({
  service: 'gmail',
  connectionTimeout: 5000, // 5 segundos max para conectar
  greetingTimeout: 5000,   // 5 segundos max para saludo SMTP
  socketTimeout: 8000,     // 8 segundos de inactividad de socket
  auth: {
    user: process.env.EMAIL_USER || 'tu-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'tu-contraseña-de-aplicación',
  },
});

// Brevo y Resend van por HTTPS (Render puede bloquear SMTP); Gmail queda de respaldo. Lanza si ninguno pudo.
const enviarCorreo = async ({ para, nombre, asunto, html, responderA }, crearTransporte = crearTransporteGmail) => {
  const { BREVO_API_KEY, RESEND_API_KEY, EMAIL_USER } = process.env;
  const intentos = [];
  if (BREVO_API_KEY) {
    intentos.push(['Brevo', 'https://api.brevo.com/v3/smtp/email', { 'api-key': BREVO_API_KEY }, {
      sender: { name: 'FinanceFlow', email: EMAIL_USER || 'sebastianarce2010@gmail.com' },
      to: [{ email: para, name: nombre }],
      subject: asunto,
      htmlContent: html,
      ...(responderA && { replyTo: { email: responderA } }),
    }]);
  }
  if (RESEND_API_KEY) {
    intentos.push(['Resend', 'https://api.resend.com/emails', { Authorization: `Bearer ${RESEND_API_KEY}` }, {
      from: 'FinanceFlow <onboarding@resend.dev>', to: para, subject: asunto, html,
      ...(responderA && { reply_to: responderA }),
    }]);
  }

  for (const [proveedor, url, cabeceras, cuerpo] of intentos) {
    try {
      const respuesta = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...cabeceras },
        body: JSON.stringify(cuerpo),
        signal: AbortSignal.timeout(10000),
      });
      if (respuesta.ok) {
        console.log(`Correo enviado con ${proveedor}`);
        return proveedor;
      }
      console.warn(`${proveedor} devolvió un error:`, respuesta.status, (await respuesta.text?.())?.slice(0, 200));
    } catch (error) {
      console.error(`Error al conectar con ${proveedor}:`, error.message);
    }
  }

  await crearTransporte().sendMail({ from: EMAIL_USER || 'noreply@financeflow.com', to: para, subject: asunto, html, replyTo: responderA });
  console.log('Correo enviado con Gmail');
  return 'Gmail';
};

module.exports = { enviarCorreo, crearTransporteGmail };
