/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/utils/fecha.js
 * Capa / módulo ...: Backend · Utilidad
 * Función .........: Fecha de hoy en Perú (el servidor corre en UTC, 5 horas adelantado) y último día de un mes.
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

// Recibe AAAA-MM; el día 0 del mes siguiente es el último de este
const ultimoDiaDelMes = (periodo) => {
  const [anio, mes] = periodo.split('-').map(Number);
  return new Date(Date.UTC(anio, mes, 0)).getUTCDate();
};

module.exports = { hoyPeru, ultimoDiaDelMes };
