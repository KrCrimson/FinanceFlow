/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/components/MisDatosSection.jsx
 * Capa / módulo ...: Frontend · Componente
 * Función .........: Perfil: descargar los datos propios y autorizar o retirar el envío de comprobantes a Google.
 * Casos de uso ....: CU-12 Gestionar información de perfil
 * Depende de ......: frontend/src/services/userService.js
 * Lo usan .........: frontend/src/pages/ProfilePage.jsx
 * Pruebas .........: frontend/src/__tests__/MisDatosSection.test.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useState } from "react";
import { exportarDatos, cambiarPermisoOcr } from "../services/userService";

function MisDatosSection({ ocrAutorizado = false, onCambio }) {
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");

  const ejecutar = async (accion) => {
    try {
      setOcupado(true);
      setError("");
      await accion();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  const descargar = () =>
    ejecutar(async () => {
      const datos = await exportarDatos();
      const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "mis-datos-financeflow.json";
      enlace.click();
      URL.revokeObjectURL(url);
    });

  const cambiarOcr = () =>
    ejecutar(async () => {
      await cambiarPermisoOcr(!ocrAutorizado);
      await onCambio();
    });

  const boton = "shrink-0 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-60";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 my-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">🛡️ Mis datos y permisos</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-xl">
          <div>
            <h3 className="font-semibold text-gray-800">Descargar mis datos</h3>
            <p className="text-sm text-gray-600">Un archivo JSON con tu cuenta, movimientos, cierres, recordatorios y accesos.</p>
          </div>
          <button type="button" onClick={descargar} disabled={ocupado} className={boton}>
            Descargar
          </button>
        </div>
        <div className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-xl">
          <div>
            <h3 className="font-semibold text-gray-800">
              Escanear comprobantes: {ocrAutorizado ? "autorizado" : "no autorizado"}
            </h3>
            <p className="text-sm text-gray-600">Al escanear, la imagen se envía a Google (Estados Unidos) para leer el monto y los datos.</p>
          </div>
          <button type="button" onClick={cambiarOcr} disabled={ocupado} className={boton}>
            {ocrAutorizado ? "Retirar permiso" : "Autorizar"}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 mt-3">
          {error}
        </p>
      )}
    </div>
  );
}

export default MisDatosSection;
