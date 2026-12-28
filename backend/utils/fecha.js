/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/utils/fecha.js
 * Capa / módulo ...: Backend · Utilidad
 * Función .........: Fecha de hoy en Perú. El servidor corre en UTC, 5 horas adelantado.
 * Casos de uso ....: CU-15 Realizar cierre mensual
 *                    CU-17 Marcar y quitar ingreso constante
 * Lo usan .........: backend/services/movimientos.service.js
 *                    backend/services/cierres.service.js
 *                    backend/services/ocr.service.js
 * Pruebas .........: backend/__tests__/movimientos.service.test.js
 *                    backend/__tests__/cierres.service.test.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
// AAAA-MM-DD. Perú es UTC-5 todo el año, sin horario de verano.
const hoyPeru = () => new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString().slice(0, 10);

module.exports = { hoyPeru };
