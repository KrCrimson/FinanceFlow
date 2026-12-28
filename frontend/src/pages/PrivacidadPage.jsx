/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/pages/PrivacidadPage.jsx
 * Capa / módulo ...: Frontend · Pantalla
 * Función .........: Muestra la política de privacidad.
 * Requerimientos ..: RF-38  (módulos: Información legal y ayuda)
 * Casos de uso ....: CU-01 Registrar cuenta
 * Depende de ......: frontend/src/utils/politica.js
 * Lo usan .........: frontend/src/App.jsx
 * Documento .......: SRS FinanceFlow v4.0 (G03-FinanceFlow-FD03), Anexo A – Trazabilidad
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React from "react";
import { Link } from "react-router-dom";
import { POLITICA_TEXTO } from "../utils/politica";

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-gray-900/60 p-8 sm:p-12 rounded-3xl border border-gray-800 shadow-2xl backdrop-blur-md">
        
        {/* Header */}
        <div className="border-b border-gray-800 pb-6">
          <Link to="/" className="text-emerald-400 font-bold text-xs uppercase tracking-wider hover:underline">
            ← Volver a FinanceFlow
          </Link>
          <h1 className="text-3xl font-extrabold text-white mt-2">Política de Privacidad y Protección de Datos</h1>
          <p className="text-xs text-gray-400 mt-1">
            Conforme a la Ley N° 29733 (Ley de Protección de Datos Personales del Perú) • {POLITICA_TEXTO}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm text-gray-300 leading-relaxed">
          
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">1. Quién trata sus datos</h2>
            <p>
              <strong>FinanceFlow</strong> (en adelante, "la Aplicación") trata sus datos personales conforme a la <strong>Ley N° 29733, Ley de Protección de Datos Personales</strong>, y su Reglamento, aprobado por el <strong>Decreto Supremo N° 016-2024-JUS</strong>.
            </p>
            <p className="text-xs text-gray-400">
              <strong>Titular del banco de datos y responsable del tratamiento:</strong> Sebastian Rodrigo Arce Bracamonte (persona natural), RUC 10717199567, con domicilio en Callao 261, Tacna 23001, Perú. <strong>Contacto:</strong> financeflowvalt@gmail.com. Los datos se guardan en el banco de datos de usuarios de FinanceFlow.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">2. Qué datos tratamos y para qué</h2>
            <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
              <li><strong>Cuenta (obligatorios):</strong> nombre, correo electrónico y contraseña, que se guarda cifrada con un hash. Sirven para crear su cuenta, iniciar sesión y recuperar el acceso. Sin ellos no es posible registrarse.</li>
              <li><strong>Movimientos (los ingresa usted):</strong> ingresos, egresos, categorías, fondo fijo, cierres de caja y metas de compra. Sirven para mostrarle su balance y sus reportes. Usted decide qué registrar; si no registra nada, la Aplicación no tendrá qué mostrar.</li>
              <li><strong>Préstamos y recordatorios (opcionales):</strong> descripción, monto, fecha y nombre o contacto de la otra persona. Si anota datos de otra persona, hágalo solo con su conocimiento y evite incluir más de lo necesario.</li>
              <li><strong>Comprobantes (opcionales):</strong> la imagen que usted elige escanear. Se usa para leer el monto y los datos del comprobante. FinanceFlow no guarda la imagen.</li>
              <li><strong>Libro de Reclamaciones (solo si presenta una hoja):</strong> nombre, documento de identidad, domicilio, correo, teléfono, apoderado si es menor y lo que escriba. Sirven para registrarla y responderle, como exige el Código de Protección y Defensa del Consumidor. No necesita tener cuenta.</li>
              <li><strong>Datos técnicos:</strong> verificación en dos pasos, si la activa; fecha y versión de los textos que aceptó; fecha y hora de sus inicios y cierres de sesión y de los intentos fallidos, para proteger su cuenta; y datos de los errores de la Aplicación.</li>
            </ul>
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-amber-200">
              <strong>Datos sensibles:</strong> la Ley N° 29733 considera sensibles los <strong>ingresos económicos</strong>. Por eso le pedimos autorizarlos en una casilla aparte. Como registrar ingresos es la función principal de la Aplicación, sin esa autorización no es posible usarla.
            </div>
            <p>
              No vendemos sus datos, no los usamos para publicidad y no tomamos decisiones automatizadas ni elaboramos perfiles que le afecten.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">3. Permisos de la aplicación móvil</h2>
            <p>
              La versión móvil solo pide acceso a su <strong>galería de fotos</strong>, y únicamente cuando usted elige escanear un comprobante.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">4. Transferencia Internacional de Datos a Terceros Encargados</h2>
            <p>
              Para prestar el servicio, sus datos se envían a los siguientes proveedores, varios de ellos fuera del Perú:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-gray-300 border border-gray-800 rounded-xl">
                <thead className="bg-gray-800 text-emerald-400 uppercase font-bold">
                  <tr>
                    <th className="p-2.5">Proveedor</th>
                    <th className="p-2.5">País Destino</th>
                    <th className="p-2.5">Finalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <tr>
                    <td className="p-2.5 font-semibold">Culqi</td>
                    <td className="p-2.5">Perú</td>
                    <td className="p-2.5">Cobro del plan Pro, cuando esté a la venta. Hoy no se cobra (los datos de la tarjeta los recibe Culqi; FinanceFlow no los almacena)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">MongoDB Atlas</td>
                    <td className="p-2.5">Estados Unidos*</td>
                    <td className="p-2.5">Almacenamiento de la base de datos</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Render / Vercel</td>
                    <td className="p-2.5">Estados Unidos*</td>
                    <td className="p-2.5">Alojamiento del servidor y de la página web</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Google (Gemini API)</td>
                    <td className="p-2.5">Estados Unidos</td>
                    <td className="p-2.5">Lectura automatizada (OCR) de las imágenes de comprobantes que usted envía</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Resend, Brevo o Google (Gmail)</td>
                    <td className="p-2.5">Estados Unidos / Unión Europea*</td>
                    <td className="p-2.5">Envío de correos operativos (por ejemplo, recuperación de contraseña)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Sentry</td>
                    <td className="p-2.5">Estados Unidos*</td>
                    <td className="p-2.5">Registro de errores técnicos, sin grabar la pantalla ni recibir sus movimientos</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500">
              * País según la región contratada con cada proveedor. Estos proveedores actúan como encargados del tratamiento y solo reciben los datos necesarios para su función.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">5. Sus derechos y cómo ejercerlos</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-gray-300 border border-gray-800 rounded-xl">
                <thead className="bg-gray-800 text-emerald-400 uppercase font-bold">
                  <tr>
                    <th className="p-2.5">Derecho</th>
                    <th className="p-2.5">Qué puede pedir</th>
                    <th className="p-2.5">Plazo máximo de respuesta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <tr>
                    <td className="p-2.5 font-semibold">Información</td>
                    <td className="p-2.5">Saber para qué y cómo se tratan sus datos</td>
                    <td className="p-2.5">8 días hábiles</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Acceso</td>
                    <td className="p-2.5">Obtener los datos suyos que tenemos. Puede descargarlos usted mismo desde su perfil</td>
                    <td className="p-2.5">20 días hábiles</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Rectificación</td>
                    <td className="p-2.5">Corregir datos inexactos. El nombre y el correo puede cambiarlos usted mismo en su perfil</td>
                    <td className="p-2.5">10 días hábiles</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Cancelación</td>
                    <td className="p-2.5">Eliminar sus datos. Puede hacerlo usted mismo, al instante, desde su perfil</td>
                    <td className="p-2.5">10 días hábiles</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold">Oposición</td>
                    <td className="p-2.5">Oponerse a un tratamiento concreto</td>
                    <td className="p-2.5">10 días hábiles</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-300">
              <strong>📧 Cómo solicitarlo:</strong> escriba a <span className="font-bold underline">financeflowvalt@gmail.com</span> indicando su nombre, qué solicita, un correo para responderle, la fecha y su firma, y adjunte copia de su documento de identidad. Puede <strong>retirar su consentimiento</strong> en cualquier momento; el permiso para escanear comprobantes se retira desde su perfil.
            </div>
            <p className="text-xs text-gray-400">
              Si no respondemos o no está de acuerdo con la respuesta, puede reclamar ante la Autoridad Nacional de Protección de Datos Personales, del Ministerio de Justicia y Derechos Humanos.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">6. Cuánto tiempo conservamos sus datos</h2>
            <p>
              Conservamos sus datos mientras su cuenta exista. Al usar <strong>Eliminar cuenta</strong> en su perfil se borran de inmediato, de nuestra base de datos en uso, su cuenta, movimientos, cierres, recordatorios y registros. No se puede deshacer.
            </p>
            <p>
              Hay dos excepciones. El registro de inicios y cierres de sesión se guarda 2 años, como obliga el Reglamento; si elimina su cuenta, queda sin su nombre ni su correo. Las hojas del Libro de Reclamaciones se conservan, con sus datos, al menos 2 años desde que las presenta.
            </p>
            <p className="text-xs text-gray-400">
              Los proveedores de la sección 4 pueden conservar copias de respaldo y registros técnicos por un tiempo limitado, según sus propias políticas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">7. Consentimiento</h2>
            <p>
              Al crear su cuenta usted acepta esta política y autoriza el tratamiento de sus ingresos en dos casillas separadas, que nunca vienen marcadas. Guardamos la versión aceptada y la fecha. Si la política cambia de forma importante, le pediremos aceptarla de nuevo. Si no está de acuerdo, puede eliminar su cuenta.
            </p>
            <p className="text-xs text-gray-400">
              <strong>Lectura de comprobantes (OCR):</strong> al escanear, la imagen se envía a Google (Estados Unidos). Antes del primer escaneo le pediremos su autorización, que puede retirar desde su perfil. Los datos leídos pueden tener errores: revíselos antes de guardar.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} FinanceFlow SaaS. Conforme a la Ley N° 29733 del Perú.
        </div>

      </div>
    </div>
  );
}
