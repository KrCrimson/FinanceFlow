/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/AdminDashboardPage.test.jsx
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Comprueba que el portal no pida una clave propia: el acceso lo decide el servidor.
 * Casos de uso ....: CU-22 Administrar la plataforma
 * Depende de ......: frontend/src/pages/AdminDashboardPage.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { render, screen } from '@testing-library/react';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import { getAdminMetrics, getAdminUsuarios, getAdminPagos } from '../services/adminService';

jest.mock('../services/adminService');

const rechazo = (status, data = {}) => Object.assign(new Error('rechazado'), { response: { status, data } });

describe('Portal de administración', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    [getAdminMetrics, getAdminUsuarios, getAdminPagos].forEach((f) => f.mockReset());
  });
  afterEach(() => jest.restoreAllMocks());

  const servidorResponde = (error) =>
    [getAdminMetrics, getAdminUsuarios, getAdminPagos].forEach((f) => f.mockRejectedValue(error));

  it.each([
    [401, /Inicia sesión/i],
    [403, /no es de administrador/i],
  ])('con respuesta %s no muestra el panel', async (status, texto) => {
    servidorResponde(rechazo(status));
    const { container } = render(<AdminDashboardPage />);
    expect(await screen.findByText(texto)).toBeInTheDocument();
    expect(container.querySelector('input[type="password"]')).toBeNull();
    expect(screen.queryByText(/Total Usuarios/i)).not.toBeInTheDocument();
  });

  it('a un administrador sin verificación en dos pasos le pide activarla', async () => {
    servidorResponde(rechazo(403, { mfaRequerido: true }));
    render(<AdminDashboardPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent(/verificación en dos pasos/i);
  });

  it('a un administrador le muestra el panel sin pedir clave', async () => {
    getAdminMetrics.mockResolvedValue({ success: true, totalUsuarios: 7 });
    getAdminUsuarios.mockResolvedValue({ success: true, usuarios: [] });
    getAdminPagos.mockResolvedValue({ success: true, pagos: [] });
    render(<AdminDashboardPage />);
    expect(await screen.findByText('7')).toBeInTheDocument();
    expect(screen.queryByText(/Clave de Acceso/i)).not.toBeInTheDocument();
  });
});
