/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/RegisterPage.test.jsx
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Pruebas automáticas de RegisterPage: verifican que el comportamiento descrito en el SRS se cumple.
 * Requerimientos ..: RF-01  (módulos: Cuenta)
 * Calidad (RNF) ...: RNF-10
 * Casos de uso ....: CU-01 Registrar cuenta
 * Reglas de negocio : RN-01
 * Depende de ......: frontend/src/pages/RegisterPage.jsx
 * Documento .......: SRS FinanceFlow v4.0 (G03-FinanceFlow-FD03), Anexo A – Trazabilidad
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */


import { render, screen, fireEvent, act } from '@testing-library/react';
import RegisterPage from '../pages/RegisterPage';
import { register as registerUser } from '../services/auth-adapter';

jest.mock('../services/auth-adapter', () => ({ register: jest.fn() }));

describe('RegisterPage', () => {
  it('renderiza el formulario y valida campos', async () => {
    render(<RegisterPage />);
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: 'A' } });
      fireEvent.blur(screen.getByPlaceholderText(/Nombre/i));
      fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }));
    });
    expect(await screen.findByText(/Nombre muy corto/i)).toBeInTheDocument();
  });
  it('muestra mensaje de éxito tras registro simulado', async () => {
    render(<RegisterPage />);
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: 'Test' } });
      fireEvent.change(screen.getByPlaceholderText(/Email/i), { target: { value: 'test@mail.com' } });
      fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '123456' } });
      fireEvent.click(screen.getByRole('button'));
    });
    // Aquí deberías mockear el servicio y esperar el mensaje de éxito
  });

  describe('consentimiento (Ley 29733)', () => {
    const llenar = () => {
      fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: 'Test' } });
      fireEvent.change(screen.getByPlaceholderText(/Email/i), { target: { value: 'test@mail.com' } });
      fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '123456' } });
    };

    beforeEach(() => registerUser.mockReset().mockResolvedValue({}));

    it('las casillas vienen sin marcar y enlazan a la política y los términos', () => {
      render(<RegisterPage />);
      expect(screen.getAllByRole('checkbox')).toHaveLength(2);
      screen.getAllByRole('checkbox').forEach((c) => expect(c).not.toBeChecked());
      expect(screen.getByRole('link', { name: /Términos/i })).toHaveAttribute('href', '/terminos');
      expect(screen.getByRole('link', { name: /Política de Privacidad/i })).toHaveAttribute('href', '/privacidad');
    });

    it('no registra si no se acepta la política', async () => {
      render(<RegisterPage />);
      await act(async () => {
        llenar();
        fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }));
      });
      expect(await screen.findByText(/Debes aceptar la Política de Privacidad/i)).toBeInTheDocument();
      expect(registerUser).not.toHaveBeenCalled();
    });

    it('no registra si falta autorizar los datos sensibles', async () => {
      render(<RegisterPage />);
      await act(async () => {
        llenar();
        fireEvent.click(screen.getAllByRole('checkbox')[0]);
        fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }));
      });
      expect(await screen.findByText(/Debes autorizar el tratamiento de tus ingresos/i)).toBeInTheDocument();
      expect(registerUser).not.toHaveBeenCalled();
    });

    it('registra enviando las dos aceptaciones', async () => {
      render(<RegisterPage />);
      await act(async () => {
        llenar();
        screen.getAllByRole('checkbox').forEach((c) => fireEvent.click(c));
        fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }));
      });
      expect(registerUser).toHaveBeenCalledWith('Test', 'test@mail.com', '123456', true, true);
    });
  });
});
