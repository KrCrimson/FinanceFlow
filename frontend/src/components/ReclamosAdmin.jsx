/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/components/ReclamosAdmin.jsx
 * Capa / módulo ...: Frontend · Componentes
 * Función .........: Portal de administración: hojas de reclamación, su plazo y la respuesta.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useEffect, useState } from "react";
import { getReclamos, responderReclamo } from "../services/adminService";

const dia = (iso) => iso.slice(0, 10).split("-").reverse().join("/");

function ReclamosAdmin() {
  const [reclamos, setReclamos] = useState([]);
  const [textos, setTextos] = useState({});
  const [aviso, setAviso] = useState("");

  const cargar = async () => {
    try {
      const res = await getReclamos();
      if (res?.success) setReclamos(res.reclamos);
    } catch (err) {
      setAviso("No se pudieron cargar las hojas de reclamación.");
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const responder = async (id) => {
    try {
      const res = await responderReclamo(id, textos[id] || "");
      setAviso(res.message);
      cargar();
    } catch (err) {
      setAviso(err.response?.data?.message || "No se pudo responder.");
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl space-y-4">
      <h2 className="text-lg font-black text-white">📖 Libro de Reclamaciones</h2>
      {aviso && <p role="status" className="text-sm text-amber-200">{aviso}</p>}
      {reclamos.length === 0 && <p className="text-sm text-gray-500">No hay hojas registradas.</p>}
      {reclamos.map((r) => (
        <article key={r._id} className="border border-gray-800 rounded-2xl p-4 text-sm space-y-2">
          <p className="font-bold text-white">
            {r.numero} · {r.tipo} · {r.nombre} ({r.email})
          </p>
          <p className="text-xs text-gray-400">
            Recibida el {new Date(r.fecha).toLocaleDateString("es-PE")} · {r.respondidoEn ? `respondida el ${new Date(r.respondidoEn).toLocaleDateString("es-PE")}` : `responder antes del ${dia(r.fechaLimite)}`}
          </p>
          <p className="whitespace-pre-wrap break-words">{r.detalle}</p>
          <p className="whitespace-pre-wrap break-words text-gray-300">Pide: {r.pedido}</p>
          {r.respondidoEn ? (
            <p className="whitespace-pre-wrap break-words text-emerald-300">Respuesta: {r.respuesta}</p>
          ) : (
            <>
              <textarea
                aria-label={`Respuesta a la hoja ${r.numero}`}
                rows={3}
                maxLength={3000}
                value={textos[r._id] || ""}
                onChange={(e) => setTextos({ ...textos, [r._id]: e.target.value })}
                className="w-full bg-gray-950 border border-gray-700 rounded-xl p-2 text-gray-100"
              />
              <button type="button" onClick={() => responder(r._id)} className="bg-emerald-600 text-white font-bold rounded-xl px-4 py-2 text-xs">
                Enviar respuesta
              </button>
            </>
          )}
        </article>
      ))}
    </div>
  );
}

export default ReclamosAdmin;
