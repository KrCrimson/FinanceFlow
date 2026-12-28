/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/database/reclamo.model.js
 * Capa / módulo ...: Backend · Base de datos (modelos)
 * Función .........: Hoja del Libro de Reclamaciones. Se conserva al menos 2 años, aunque se elimine la cuenta.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const mongoose = require('mongoose');

const texto = { type: String, required: true };

// Sin referencia a Usuario: se puede reclamar sin cuenta y la hoja no se borra con ella
const reclamoSchema = new mongoose.Schema({
  numero: { ...texto, unique: true },
  fecha: { type: Date, default: Date.now },
  tipo: { ...texto, enum: ['reclamo', 'queja'] },
  nombre: texto,
  documento: texto,
  domicilio: texto,
  email: texto,
  telefono: String,
  apoderado: String,
  bien: { ...texto, enum: ['producto', 'servicio'] },
  monto: Number,
  descripcionBien: texto,
  detalle: texto,
  pedido: texto,
  respuesta: String,
  respondidoEn: Date,
}, { versionKey: false });

module.exports = mongoose.model('Reclamo', reclamoSchema);
