/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/components/CookieBanner.jsx
 * Capa / módulo ...: Frontend · Componente
 * Función .........: Aviso de almacenamiento esencial del navegador, recordado en el dispositivo.
 * Requerimientos ..: RF-38  (módulos: Información legal y ayuda)
 * Casos de uso ....: CU-01 Registrar cuenta
 * Lo usan .........: frontend/src/App.jsx
 * Pruebas .........: frontend/src/__tests__/componentes-base.test.jsx
 * Documento .......: SRS FinanceFlow v4.0 (G03-FinanceFlow-FD03), Anexo A – Trazabilidad
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [aceptado, setAceptado] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem("financeflow_cookie_consent");
    if (!consent) {
      setAceptado(false);
    }
  }, []);

  const handleEntendido = () => {
    localStorage.setItem("financeflow_cookie_consent", "entendido");
    setAceptado(true);
  };

  if (aceptado) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-lg z-50 bg-gray-900/95 border border-gray-800 p-5 rounded-3xl shadow-2xl backdrop-blur-md animate-fade-in text-white space-y-4">
      <div className="flex items-start space-x-3">
        <span className="text-2xl">🍪</span>
        <div className="space-y-1">
          <h4 className="font-bold text-xs text-white">Privacidad y Cookies</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            Guardamos en tu navegador solo lo necesario para mantener tu sesión y tus preferencias. No usamos cookies de publicidad. Lee nuestros{" "}
            <Link to="/terminos" className="text-emerald-400 underline font-semibold hover:text-emerald-300">
              Términos
            </Link>{" "}
            y{" "}
            <Link to="/privacidad" className="text-emerald-400 underline font-semibold hover:text-emerald-300">
              Política de Privacidad
            </Link>.
          </p>
        </div>
      </div>

      <button
        onClick={handleEntendido}
        className="w-full py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/20 text-center"
      >
        Entendido
      </button>
    </div>
  );
}
