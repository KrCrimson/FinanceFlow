/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: mobile/src/utils/fecha.js
 * Capa / módulo ...: Prototipo móvil · Fuera del alcance de esta versión (SRS III.4)
 * Función .........: Fecha del usuario y lectura de fechas guardadas sin hora (igual que frontend/src/utils/fecha.js).
 * Lo usan .........: mobile/src/screens/{Dashboard,Planner,NewMovement,Reminders}Screen.js
 * Pruebas .........: mobile/__tests__/fecha.test.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const dos = (n) => String(n).padStart(2, "0");

// AAAA-MM-DD del usuario. toISOString() da la fecha UTC: en Perú, desde las 7 p. m. ya es mañana.
export const diaLocal = (d = new Date()) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;

// El servidor agrupa por día UTC; al mediodía, el día es el mismo en UTC y en Perú.
export const alMediodia = (d = new Date()) => `${diaLocal(d)}T12:00:00.000Z`;

// Una fecha escrita sin hora se guarda a medianoche UTC; leída tal cual, en Perú sale el día anterior.
export const soloDia = (iso) => {
  const [anio, mes, dia] = String(iso).slice(0, 10).split("-").map(Number);
  return new Date(anio, mes - 1, dia);
};
