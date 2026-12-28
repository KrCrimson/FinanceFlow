/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: mobile/__tests__/fecha.test.js
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Comprueba que la fecha sea la del usuario. Ejecutar con TZ=America/Lima.
 * Depende de ......: mobile/src/utils/fecha.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { alMediodia, diaLocal, soloDia } from "../src/utils/fecha";

const noche = new Date("2026-11-30T20:00:00-05:00"); // en UTC ya es 1 de diciembre

describe("fecha del usuario", () => {
  it("se ejecuta en la zona horaria de Perú", () => {
    expect(noche.getTimezoneOffset()).toBe(300);
  });

  it("de noche sigue siendo hoy", () => {
    expect(diaLocal(noche)).toBe("2026-11-30");
    expect(alMediodia(noche)).toBe("2026-11-30T12:00:00.000Z");
  });

  it("un vencimiento guardado sin hora conserva su día", () => {
    expect(diaLocal(soloDia("2026-11-30T00:00:00.000Z"))).toBe("2026-11-30");
    expect(diaLocal(soloDia("2026-11-30"))).toBe("2026-11-30");
  });
});
