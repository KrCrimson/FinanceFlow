/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/controllers/reclamos.controller.js
 * Capa / módulo ...: Backend · Controladores
 * Función .........: Registra hojas de reclamación, envía la copia por correo y guarda la respuesta.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Pruebas .........: backend/integration/reclamos.itest.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const mongoose = require('mongoose');
const Reclamo = require('../database/reclamo.model');
const { reclamoSchema, respuestaSchema } = require('../schemas/reclamo.schema');
const correo = require('../utils/correo');
const { hoyPeru } = require('../utils/fecha');

// Los mismos datos que publica la política de privacidad
const PROVEEDOR = {
  nombre: 'Sebastian Rodrigo Arce Bracamonte (FinanceFlow)',
  ruc: '10717199567',
  domicilio: 'Callao 261, Tacna 23001, Perú',
  correo: 'financeflowvalt@gmail.com',
};
const DIAS_HABILES = 15;

// 15 días hábiles sin contar sábados ni domingos. No descuenta feriados: así la fecha nunca queda tarde.
const fechaLimite = (fecha) => {
  const dia = new Date(new Date(fecha).getTime() - 5 * 60 * 60 * 1000); // hora de Perú
  for (let faltan = DIAS_HABILES; faltan > 0;) {
    dia.setUTCDate(dia.getUTCDate() + 1);
    if (dia.getUTCDay() % 6 !== 0) faltan -= 1;
  }
  return dia.toISOString().slice(0, 10);
};

// Lo escribe cualquiera y va dentro de un correo en HTML
const escapar = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const tabla = (filas) => `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif">${filas
  .filter(([, v]) => v !== undefined && v !== null && v !== '')
  .map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td style="white-space:pre-wrap">${escapar(v)}</td></tr>`)
  .join('')}</table>`;

const hoja = (r) => `<h2>Libro de Reclamaciones · Hoja ${r.numero}</h2>${tabla([
  ['Proveedor', `${PROVEEDOR.nombre}, RUC ${PROVEEDOR.ruc}, ${PROVEEDOR.domicilio}`],
  ['Fecha y hora', new Date(r.fecha).toLocaleString('es-PE', { timeZone: 'America/Lima' })],
  ['Tipo', r.tipo],
  ['Consumidor', r.nombre],
  ['DNI o CE', r.documento],
  ['Domicilio', r.domicilio],
  ['Correo', r.email],
  ['Teléfono', r.telefono],
  ['Padre, madre o apoderado', r.apoderado],
  ['Bien contratado', r.bien],
  ['Monto reclamado (S/)', r.monto],
  ['Descripción', r.descripcionBien],
  ['Detalle', r.detalle],
  ['Pedido', r.pedido],
])}<p>Responderemos en un plazo no mayor de ${DIAS_HABILES} días hábiles.</p>`;

const siguienteNumero = async () => {
  const anio = hoyPeru().slice(0, 4);
  const contador = await mongoose.connection.collection('contadores')
    .findOneAndUpdate({ _id: `reclamos-${anio}` }, { $inc: { n: 1 } }, { upsert: true, returnDocument: 'after' });
  return `${anio}-${String(contador.n).padStart(6, '0')}`;
};

module.exports = {
  fechaLimite,

  crear: async (req, res) => {
    const datos = reclamoSchema.safeParse(req.body);
    if (!datos.success) {
      const campos = [...new Set(datos.error.issues.map((i) => i.path.join('.')))].join(', ');
      return res.status(400).json({ message: `Revisa estos campos: ${campos || 'todos'}` });
    }
    try {
      const reclamo = await Reclamo.create({ ...datos.data, numero: await siguienteNumero() });
      const asunto = `Libro de Reclamaciones · Hoja ${reclamo.numero}`;
      const html = hoja(reclamo);
      const [alConsumidor, alProveedor] = await Promise.allSettled([
        correo.enviarCorreo({ para: reclamo.email, nombre: reclamo.nombre, asunto, html, responderA: PROVEEDOR.correo }),
        correo.enviarCorreo({ para: PROVEEDOR.correo, nombre: 'FinanceFlow', asunto, html }),
      ]);
      // La hoja ya está registrada: un fallo de correo se avisa, no la anula
      [alConsumidor, alProveedor].filter((r) => r.status === 'rejected')
        .forEach((r) => console.error(`Hoja ${reclamo.numero}: no se pudo enviar el correo:`, r.reason?.message));
      return res.status(201).json({
        numero: reclamo.numero,
        fecha: reclamo.fecha,
        fechaLimite: fechaLimite(reclamo.fecha),
        correoEnviado: alConsumidor.status === 'fulfilled',
        proveedor: PROVEEDOR,
      });
    } catch (error) {
      console.error('Error al registrar la hoja de reclamación:', error.message);
      return res.status(500).json({ message: 'No se pudo registrar. Inténtalo de nuevo o escríbenos a financeflowvalt@gmail.com.' });
    }
  },

  // Solo administradores (la ruta lo exige)
  listar: async (req, res) => {
    try {
      const reclamos = await Reclamo.find().sort({ fecha: -1 }).limit(200).lean();
      res.json({ success: true, reclamos: reclamos.map((r) => ({ ...r, fechaLimite: fechaLimite(r.fecha) })) });
    } catch (error) {
      res.status(500).json({ success: false, message: 'No se pudieron cargar las hojas' });
    }
  },

  responder: async (req, res) => {
    const datos = respuestaSchema.safeParse(req.body);
    if (!datos.success) return res.status(400).json({ message: 'Escribe la respuesta' });
    const reclamo = mongoose.isValidObjectId(req.params.id) && await Reclamo.findById(req.params.id);
    if (!reclamo) return res.status(404).json({ message: 'Hoja no encontrada' });
    if (reclamo.respondidoEn) return res.status(409).json({ message: 'Esta hoja ya fue respondida' });
    const { respuesta } = datos.data;
    try {
      await correo.enviarCorreo({
        para: reclamo.email,
        nombre: reclamo.nombre,
        responderA: PROVEEDOR.correo,
        asunto: `Respuesta a su hoja ${reclamo.numero} · FinanceFlow`,
        html: `<h2>Respuesta a la hoja ${reclamo.numero}</h2>${tabla([['Su pedido', reclamo.pedido], ['Respuesta', respuesta]])}`,
      });
    } catch (error) {
      console.error(`Hoja ${reclamo.numero}: no se pudo enviar la respuesta:`, error.message);
      return res.status(502).json({ message: 'No se pudo enviar el correo, así que la respuesta no quedó registrada.' });
    }
    reclamo.respuesta = respuesta;
    reclamo.respondidoEn = new Date();
    await reclamo.save();
    return res.json({ success: true, message: `Respuesta enviada a ${reclamo.email}` });
  },
};
