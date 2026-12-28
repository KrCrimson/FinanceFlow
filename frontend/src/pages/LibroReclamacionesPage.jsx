/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/pages/LibroReclamacionesPage.jsx
 * Capa / módulo ...: Frontend · Páginas
 * Función .........: Hoja de reclamación pública (sin cuenta) y constancia para imprimir.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Pruebas .........: frontend/src/__tests__/LibroReclamaciones.test.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useState } from "react";

const API_URL = `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/reclamaciones`;

const VACIO = {
  tipo: "reclamo", nombre: "", documento: "", domicilio: "", email: "", telefono: "", apoderado: "",
  bien: "servicio", monto: "", descripcionBien: "", detalle: "", pedido: "",
};

// [campo, etiqueta, máximo, obligatorio, tipo]
const CONSUMIDOR = [
  ["nombre", "Nombres y apellidos", 120, true],
  ["documento", "DNI o carné de extranjería", 15, true],
  ["domicilio", "Domicilio", 200, true],
  ["email", "Correo electrónico", 120, true, "email"],
  ["telefono", "Teléfono (opcional)", 20, false, "tel"],
  ["apoderado", "Padre, madre o apoderado (si es menor de edad)", 120, false],
];

const campo = "w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-gray-100 text-sm focus:border-emerald-500 outline-none";

function Entrada({ id, etiqueta, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-bold text-gray-400">{etiqueta}</label>
      {children}
    </div>
  );
}

function LibroReclamacionesPage() {
  const [datos, setDatos] = useState(VACIO);
  const [constancia, setConstancia] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError("");
    try {
      const { monto, ...resto } = datos;
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(monto === "" ? resto : { ...resto, monto: Number(monto) }),
      });
      const cuerpo = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(cuerpo.message || cuerpo.error || "No se pudo registrar la hoja");
      setConstancia(cuerpo);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  const marco = "min-h-screen bg-gray-950 text-gray-100 px-4 py-10 print:bg-white print:text-black";
  const caja = "max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4 print:bg-white print:border-black";

  if (constancia) {
    const { proveedor } = constancia;
    const filas = [
      ["Proveedor", `${proveedor.nombre}, RUC ${proveedor.ruc}, ${proveedor.domicilio}`],
      ["Fecha y hora", new Date(constancia.fecha).toLocaleString("es-PE", { timeZone: "America/Lima" })],
      ["Tipo", datos.tipo],
      ["Consumidor", datos.nombre],
      ["DNI o CE", datos.documento],
      ["Domicilio", datos.domicilio],
      ["Correo", datos.email],
      ["Teléfono", datos.telefono],
      ["Padre, madre o apoderado", datos.apoderado],
      ["Bien contratado", datos.bien],
      ["Monto reclamado (S/)", datos.monto],
      ["Descripción", datos.descripcionBien],
      ["Detalle", datos.detalle],
      ["Pedido", datos.pedido],
    ].filter(([, v]) => v);

    return (
      <div className={marco}>
        <div className={caja}>
          <h1 className="text-xl font-black">Hoja de reclamación {constancia.numero}</h1>
          <p role="status" className="text-sm">
            {constancia.correoEnviado
              ? `Quedó registrada. Enviamos una copia a ${datos.email}.`
              : "Quedó registrada, pero no pudimos enviar la copia por correo. Imprímela o guárdala como PDF ahora."}
          </p>
          <dl className="text-sm space-y-2">
            {filas.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt className="text-xs font-bold text-gray-400">{nombre}</dt>
                <dd className="whitespace-pre-wrap break-words">{valor}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">Responderemos en un plazo no mayor de 15 días hábiles.</p>
          <button type="button" onClick={() => window.print()} className="print:hidden bg-emerald-500 text-gray-950 font-black rounded-xl px-5 py-2 text-sm">
            Imprimir o guardar PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={marco}>
      <form onSubmit={enviar} className={caja}>
        <h1 className="text-2xl font-black">📖 Libro de Reclamaciones</h1>
        <p className="text-xs text-gray-400">
          Sebastian Rodrigo Arce Bracamonte (FinanceFlow) · RUC 10717199567 · Callao 261, Tacna 23001, Perú
        </p>

        <h2 className="text-sm font-bold text-emerald-400">1. Quién reclama</h2>
        {CONSUMIDOR.map(([id, etiqueta, max, obligatorio, type = "text"]) => (
          <Entrada key={id} id={id} etiqueta={etiqueta}>
            <input id={id} name={id} type={type} maxLength={max} required={obligatorio} value={datos[id]} onChange={cambiar} className={campo} />
          </Entrada>
        ))}

        <h2 className="text-sm font-bold text-emerald-400">2. Qué contrató</h2>
        <Entrada id="bien" etiqueta="Tipo de bien">
          <select id="bien" name="bien" value={datos.bien} onChange={cambiar} className={campo}>
            <option value="servicio">Servicio</option>
            <option value="producto">Producto</option>
          </select>
        </Entrada>
        <Entrada id="descripcionBien" etiqueta="Descripción (por ejemplo, plan Pro o registro de movimientos)">
          <input id="descripcionBien" name="descripcionBien" maxLength={200} required value={datos.descripcionBien} onChange={cambiar} className={campo} />
        </Entrada>
        <Entrada id="monto" etiqueta="Monto reclamado en soles (opcional)">
          <input id="monto" name="monto" type="number" min="0" step="0.01" value={datos.monto} onChange={cambiar} className={campo} />
        </Entrada>

        <h2 className="text-sm font-bold text-emerald-400">3. Qué pasó</h2>
        <Entrada id="tipo" etiqueta="Tipo">
          <select id="tipo" name="tipo" value={datos.tipo} onChange={cambiar} className={campo}>
            <option value="reclamo">Reclamo: disconformidad con el producto o servicio</option>
            <option value="queja">Queja: malestar con la atención, no con el servicio en sí</option>
          </select>
        </Entrada>
        <Entrada id="detalle" etiqueta="Detalle">
          <textarea id="detalle" name="detalle" rows={5} maxLength={1500} required value={datos.detalle} onChange={cambiar} className={campo} />
        </Entrada>
        <Entrada id="pedido" etiqueta="Qué pides">
          <textarea id="pedido" name="pedido" rows={3} maxLength={800} required value={datos.pedido} onChange={cambiar} className={campo} />
        </Entrada>

        <p className="text-xs text-gray-400">
          Responderemos en un plazo no mayor de 15 días hábiles, al correo que indiques. Presentar esta hoja no impide
          acudir a otras vías ni es requisito para denunciar ante el INDECOPI. Usamos tus datos solo para atenderla,
          según la <a href="/privacidad" className="underline">política de privacidad</a>.
        </p>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <button type="submit" disabled={enviando} className="w-full bg-emerald-500 disabled:opacity-60 text-gray-950 font-black rounded-xl py-3 text-sm">
          {enviando ? "Enviando…" : "Enviar hoja"}
        </button>
      </form>
    </div>
  );
}

export default LibroReclamacionesPage;
