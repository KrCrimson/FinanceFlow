/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/components/AceptarPolitica.jsx
 * Capa / módulo ...: Frontend · Componente
 * Función .........: Pide aceptar la versión vigente de la política y los términos antes de seguir usando la aplicación.
 * Requerimientos ..: RF-38  (módulos: Información legal y ayuda)
 * Casos de uso ....: CU-01 Registrar cuenta
 *                    CU-02 Iniciar sesión
 * Depende de ......: frontend/src/services/userService.js
 *                    frontend/src/services/auth-adapter.js
 * Lo usan .........: frontend/src/components/ProtectedRoute.jsx
 *                    frontend/src/pages/RegisterPage.jsx
 * Pruebas .........: frontend/src/__tests__/AceptarPolitica.test.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useEffect, useState } from "react";
import { getProfile, aceptarPolitica } from "../services/userService";
import { logout } from "../services/auth-adapter";

const Enlace = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-accent">
    {children}
  </a>
);

export const TextoPolitica = () => (
  <span>
    He leído y acepto la <Enlace href="/privacidad">Política de Privacidad</Enlace> y los{" "}
    <Enlace href="/terminos">Términos y Condiciones</Enlace>, y autorizo el tratamiento de mis datos personales.
  </span>
);

export const TextoSensibles = () => (
  <span>
    Autorizo el tratamiento de mis <strong>ingresos económicos</strong>, que la Ley N° 29733 considera datos sensibles.
  </span>
);

let tokenAlDia = null; // sesión ya comprobada: evita preguntar al servidor en cada pantalla

export default function AceptarPolitica({ children }) {
  const token = localStorage.getItem("token");
  const [pendiente, setPendiente] = useState(false);
  const [politica, setPolitica] = useState(false);
  const [sensibles, setSensibles] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token && token === tokenAlDia) return undefined;
    let vigente = true;
    getProfile()
      .then((perfil) => {
        if (!vigente) return;
        if (perfil?.politicaPendiente) setPendiente(true);
        else tokenAlDia = token;
      })
      .catch(() => {}); // sin conexión: cada pantalla ya muestra su propio error
    return () => {
      vigente = false;
    };
  }, [token]);

  const handleAceptar = async (e) => {
    e.preventDefault();
    try {
      setEnviando(true);
      setError("");
      await aceptarPolitica();
      tokenAlDia = token;
      setPendiente(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  if (!pendiente) return children;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <form onSubmit={handleAceptar} className="bg-white text-gray-800 shadow-soft rounded-xl p-8 w-full max-w-md flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Antes de continuar</h2>
        <p className="text-sm text-gray-600">
          Actualizamos nuestra Política de Privacidad y nuestros Términos. Necesitamos tu aceptación para que sigas usando FinanceFlow.
        </p>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={politica} onChange={(e) => setPolitica(e.target.checked)} className="mt-1" />
          <TextoPolitica />
        </label>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={sensibles} onChange={(e) => setSensibles(e.target.checked)} className="mt-1" />
          <TextoSensibles />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!politica || !sensibles || enviando}
          className="bg-primary text-text font-semibold rounded-xl py-2 shadow hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enviando ? "Guardando..." : "Aceptar y continuar"}
        </button>
        <p className="text-xs text-gray-500 text-center">
          ¿No estás de acuerdo? Puedes{" "}
          <button type="button" onClick={logout} className="underline">
            cerrar sesión
          </button>{" "}
          o eliminar tu cuenta desde{" "}
          <a href="/perfil" className="underline">
            tu perfil
          </a>
          .
        </p>
      </form>
    </div>
  );
}
