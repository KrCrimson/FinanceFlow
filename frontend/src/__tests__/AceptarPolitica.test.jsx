/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/AceptarPolitica.test.jsx
 * Capa / módulo ...: Frontend · Pruebas
 * Función .........: Comprueba que nadie sigue usando la web sin aceptar la política vigente.
 * Depende de ......: frontend/src/components/AceptarPolitica.jsx
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AceptarPolitica from '../components/AceptarPolitica';
import { getProfile, aceptarPolitica } from '../services/userService';
import { logout } from '../services/auth-adapter';

jest.mock('../services/userService');
jest.mock('../services/auth-adapter', () => ({ logout: jest.fn() }));

const abrir = (token) => {
  localStorage.setItem('token', token);
  return render(<AceptarPolitica><div>Contenido privado</div></AceptarPolitica>);
};
const boton = () => screen.getByRole('button', { name: 'Aceptar y continuar' });

describe('AceptarPolitica', () => {
  beforeEach(() => jest.clearAllMocks());
  afterEach(() => localStorage.clear());

  it('con la política pendiente tapa el contenido hasta marcar las dos casillas y aceptar', async () => {
    getProfile.mockResolvedValue({ politicaPendiente: true });
    aceptarPolitica.mockResolvedValue({});
    abrir('t1');
    expect(await screen.findByText('Antes de continuar')).toBeInTheDocument();
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    const [politica, sensibles] = screen.getAllByRole('checkbox');
    expect(politica).not.toBeChecked();
    expect(sensibles).not.toBeChecked();
    fireEvent.click(politica);
    expect(boton()).toBeDisabled();
    fireEvent.click(sensibles);
    fireEvent.click(boton());
    expect(await screen.findByText('Contenido privado')).toBeInTheDocument();
    expect(aceptarPolitica).toHaveBeenCalledTimes(1);
  });

  it('si el servidor falla no deja pasar y muestra el motivo', async () => {
    getProfile.mockResolvedValue({ politicaPendiente: true });
    aceptarPolitica.mockRejectedValue(new Error('Sin conexión'));
    abrir('t2');
    (await screen.findAllByRole('checkbox')).forEach((c) => fireEvent.click(c));
    fireEvent.click(boton());
    expect(await screen.findByRole('alert')).toHaveTextContent('Sin conexión');
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
  });

  it('quien no está de acuerdo puede cerrar sesión o ir a su perfil', async () => {
    getProfile.mockResolvedValue({ politicaPendiente: true });
    abrir('t3');
    fireEvent.click(await screen.findByRole('button', { name: 'cerrar sesión' }));
    expect(logout).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'tu perfil' })).toHaveAttribute('href', '/perfil');
  });

  it('con la política al día muestra el contenido y no vuelve a preguntar en la siguiente pantalla', async () => {
    getProfile.mockResolvedValue({ politicaPendiente: false });
    const { unmount } = abrir('t4');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
    await waitFor(() => expect(getProfile).toHaveBeenCalledTimes(1));
    unmount();
    abrir('t4');
    expect(getProfile).toHaveBeenCalledTimes(1);
  });
});
