/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/fechaLocal.test.jsx
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Comprueba que «hoy» sea el día del usuario y no el de UTC, que en Perú va 5 horas adelantado.
 * Casos de uso ....: CU-06 Registrar movimiento manual
 *                    CU-11 Planificar compras (Carrera de compras planificadas)
 *                    CU-14 Realizar arqueo diario
 *                    CU-20 Gestionar préstamos y recordatorios
 * Depende de ......: frontend/src/utils/fecha.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MovimientoFormPage from '../pages/MovimientoFormPage';
import DashboardPage from '../pages/DashboardPage';
import RecordatoriosPage from '../pages/RecordatoriosPage';
import PlanificadorCompras from '../components/PlanificadorCompras';
import { getCierresPendientes } from '../services/cierresService';
import { getRecordatorios } from '../services/recordatoriosService';

jest.mock('../services/cierresService');
jest.mock('../services/recordatoriosService');
jest.mock('../hooks/useMovimientos', () => ({
  useMovimientos: () => ({ movimientos: [], loading: false, error: null }),
}));

const enPeru = (dia, hora) => jest.setSystemTime(new Date(`${dia}T${hora}:00-05:00`));

describe('La fecha es la del usuario', () => {
  beforeEach(() => {
    jest.useFakeTimers('modern');
    enPeru('2026-11-30', '20:00'); // en UTC ya es 1 de diciembre
  });
  afterEach(() => jest.useRealTimers());

  // Sin esto las pruebas pasarían siempre en un servidor en UTC (el CI fija TZ=America/Lima).
  it('se ejecuta en la zona horaria de Perú', () => {
    expect(new Date().getTimezoneOffset()).toBe(300);
  });

  it('el formulario propone hoy y no permite elegir mañana', () => {
    const { container } = render(<MovimientoFormPage />);
    const campo = container.querySelector('input[type="date"]');
    expect(campo.value).toBe('2026-11-30');
    expect(campo.max).toBe('2026-11-30');
  });

  it('el panel pide el arqueo según el día local y abre en el mes actual', () => {
    render(<DashboardPage />);
    expect(getCierresPendientes).toHaveBeenCalledWith('2026-11-30');
    expect(screen.getAllByText(/Noviembre/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Diciembre/i)).not.toBeInTheDocument();
  });

  it('una compra marcada de noche se registra con la fecha de hoy', async () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    const onUpdateEgreso = jest.fn();
    render(
      <PlanificadorCompras
        movimientos={[{ _id: '1', nombre: 'Mouse', monto: 50, estado: 'planificado' }]}
        balanceTotal={100}
        onUpdateEgreso={onUpdateEgreso}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /Comprado/ }));
    await waitFor(() => expect(onUpdateEgreso).toHaveBeenCalled());
    expect(onUpdateEgreso.mock.calls[0][1].fecha.slice(0, 10)).toBe('2026-11-30');
    window.confirm.mockRestore();
  });

  it('un recordatorio que vence hoy muestra su fecha y no sale vencido', async () => {
    getRecordatorios.mockResolvedValue([
      { _id: '1', tipo: 'pago_pendiente', descripcion: 'Luz', monto: 80, estado: 'pendiente', fechaVencimiento: '2026-11-30T00:00:00.000Z' },
    ]);
    render(<RecordatoriosPage />);
    expect(await screen.findByText(/Vence: /)).toHaveTextContent(new Date(2026, 10, 30).toLocaleDateString());
    expect(screen.getByText('Vence en 0 día(s)')).toBeInTheDocument();
  });
});
