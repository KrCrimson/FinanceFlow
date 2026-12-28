/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/utils/fecha.js
 * Capa / módulo ...: Frontend · Utilidad
 * Función .........: Fecha de hoy según el reloj del usuario y lectura de fechas guardadas sin hora.
 * Casos de uso ....: CU-06 Registrar movimiento manual
 *                    CU-11 Planificar compras (Carrera de compras planificadas)
 *                    CU-14 Realizar arqueo diario
 *                    CU-20 Gestionar préstamos y recordatorios
 * Lo usan .........: frontend/src/pages/{MovimientoForm,Dashboard,Recordatorios,Reportes}Page.jsx
 *                    frontend/src/components/PlanificadorCompras.jsx
 *                    frontend/src/hooks/useImageToMovimiento.js
 * Pruebas .........: frontend/src/__tests__/fechaLocal.test.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const dos = (n) => String(n).padStart(2, '0');

// AAAA-MM-DD del usuario. toISOString() da la fecha UTC: en Perú, desde las 7 p. m. ya es mañana.
export const hoyLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

// El servidor agrupa por día UTC; al mediodía, el día es el mismo en UTC y en Perú.
export const alMediodia = (dia) => `${dia}T12:00:00.000Z`;

// Una fecha elegida sin hora se guarda a medianoche UTC; leída tal cual, en Perú sale el día anterior.
export const soloDia = (iso) => {
  const [anio, mes, dia] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(anio, mes - 1, dia);
};
