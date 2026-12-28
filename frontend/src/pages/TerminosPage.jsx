/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/pages/TerminosPage.jsx
 * Capa / módulo ...: Frontend · Pantalla
 * Función .........: Muestra los términos de uso.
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

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-gray-900/60 p-8 sm:p-12 rounded-3xl border border-gray-800 shadow-2xl backdrop-blur-md">
        
        {/* Header */}
        <div className="border-b border-gray-800 pb-6">
          <Link to="/" className="text-emerald-400 font-bold text-xs uppercase tracking-wider hover:underline">
            ← Volver a FinanceFlow
          </Link>
          <h1 className="text-3xl font-extrabold text-white mt-2">Términos y Condiciones de Uso</h1>
          <p className="text-xs text-gray-400 mt-1">{POLITICA_TEXTO}</p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm text-gray-300 leading-relaxed">
          
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">1. Aceptación de los Términos y Edad Mínima</h2>
            <p>
              Al registrarse, acceder o utilizar la plataforma <strong>FinanceFlow</strong> (en adelante, "la Aplicación" o "el Servicio"), usted declara tener al menos <strong>18 años de edad</strong> (o la mayoría de edad legal aplicable en su jurisdicción) y acepta de forma libre, expresa e informada quedar vinculado por estos Términos y Condiciones. Si no está de acuerdo con estos términos, deberá abstenerse de utilizar el Servicio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">2. Naturaleza del Servicio y Deslinde Fiscal/Contable</h2>
            <p>
              FinanceFlow es una herramienta tecnológica de software como servicio (SaaS) destinada exclusivamente a la organización personal, gestión presupuestaria de caja chica y escaneo automatizado de comprobantes.
            </p>
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-300 space-y-1">
              <strong>⚠️ AVISO SOBRE REGULACIÓN Y ASESORÍA FISCAL:</strong>
              <p>
                FinanceFlow <strong>NO es una entidad financiera supervisada por la SBS (Superintendencia de Banca, Seguros y AFP), ni una firma de auditoría o asesoría tributaria autorizada ante la SUNAT</strong> u organismos equivalentes. La Aplicación no emite dictámenes fiscales ni declaraciones juradas oficiales. El usuario es el único responsable de verificar la exactitud de sus registros y de cumplir sus obligaciones tributarias vigentes.
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">3. Responsabilidad</h2>
            <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
              <li>FinanceFlow responde conforme a la ley por los daños que cause. Nada en estos Términos limita los derechos que le reconoce el Código de Protección y Defensa del Consumidor (Ley N° 29571).</li>
              <li>Usted es responsable de los datos que ingresa y de revisar los que lee el escáner de comprobantes antes de guardarlos.</li>
              <li>El Servicio puede interrumpirse por mantenimiento, fallas de proveedores externos o causas de fuerza mayor.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">4. Plan Pro</h2>
            <p>
              El plan Pro <strong>aún no está a la venta</strong> y hoy no se realiza ningún cobro. Antes de venderlo publicaremos aquí el precio, la forma de pago y las condiciones de cancelación y devolución. FinanceFlow no almacena datos de tarjetas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">5. Uso Aceptable y Suspensión de Cuenta</h2>
            <p>
              El usuario acepta no utilizar el Servicio para fines ilícitos, lavado de activos o vulneración de derechos de terceros. Nos reservamos el derecho de suspender o cancelar cuentas de usuario ante violaciones graves a la ley o intentos de vulnerar la seguridad del Servicio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">6. Propiedad Intelectual</h2>
            <p>
              El nombre, el logotipo y el diseño de FinanceFlow pertenecen a sus titulares. El código publicado se rige por la licencia que lo acompaña. Los datos que usted registra son suyos.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">7. Cambios en los Términos</h2>
            <p>
              Si cambiamos estos Términos de forma importante, se lo avisaremos dentro de la Aplicación y le pediremos aceptarlos de nuevo. Los cambios rigen desde que usted los acepta. Si no está de acuerdo, puede eliminar su cuenta desde su perfil.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-emerald-400">8. Ley Aplicable y Reclamos</h2>
            <p>
              Estos Términos se rigen por las leyes de la República del Perú. Puede escribirnos a financeflowvalt@gmail.com para resolver cualquier problema. Esto no le impide acudir a Indecopi ni a los jueces competentes.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} FinanceFlow SaaS. Todos los derechos reservados.
        </div>

      </div>
    </div>
  );
}
