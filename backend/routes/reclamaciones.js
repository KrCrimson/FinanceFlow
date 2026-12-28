/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/routes/reclamaciones.js
 * Capa / módulo ...: Backend · Rutas
 * Función .........: Ruta pública del Libro de Reclamaciones: se puede usar sin cuenta.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const express = require('express');
const router = express.Router();
const reclamos = require('../controllers/reclamos.controller');
const { reclamoLimiter } = require('../middlewares/rateLimit');

router.post('/', reclamoLimiter, reclamos.crear);

module.exports = router;
