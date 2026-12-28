/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/schemas/reclamo.schema.js
 * Capa / módulo ...: Backend · Esquemas de validación
 * Función .........: Valida la hoja de reclamación y la respuesta del proveedor.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const { z } = require('zod');

const texto = (max) => z.string().trim().min(1).max(max);
const opcional = (max) => z.string().trim().max(max).optional();

const reclamoSchema = z.object({
  tipo: z.enum(['reclamo', 'queja']),
  nombre: texto(120),
  documento: z.string().trim().regex(/^[A-Za-z0-9-]{6,15}$/),
  domicilio: texto(200),
  email: z.string().trim().email().max(120),
  telefono: opcional(20),
  apoderado: opcional(120),
  bien: z.enum(['producto', 'servicio']),
  monto: z.number().min(0).max(1000000).optional(),
  descripcionBien: texto(200),
  detalle: texto(1500),
  pedido: texto(800),
});

const respuestaSchema = z.object({ respuesta: texto(3000) });

module.exports = { reclamoSchema, respuestaSchema };
