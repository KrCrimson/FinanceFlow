/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/LibroReclamaciones.test.jsx
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Comprueba la hoja de reclamación, el enlace del pie y la respuesta desde el portal.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LibroReclamacionesPage from '../pages/LibroReclamacionesPage';
import Footer from '../components/Footer';
import ReclamosAdmin from '../components/ReclamosAdmin';
import { getReclamos, responderReclamo } from '../services/adminService';

jest.mock('../services/adminService');

const rellenar = () => {
  [[/Nombres y apellidos/, 'Ana Pérez'], [/DNI o carné/, '12345678'], [/^Domicilio/, 'Calle 1'], [/Correo electrónico/, 'ana@prueba.test'],
    [/^Descripción/, 'Plan'], [/^Detalle/, 'No funcionó'], [/Qué pides/, 'Que funcione']]
    .forEach(([etiqueta, value]) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value } }));
};

const responde = (ok, cuerpo) => { global.fetch = jest.fn().mockResolvedValue({ ok, json: async () => cuerpo }); };

describe('Libro de Reclamaciones', () => {
  it('envía la hoja y muestra la constancia con su número', async () => {
    responde(true, { numero: '2026-000001', fecha: '2026-12-01T15:00:00Z', correoEnviado: true, proveedor: { nombre: 'P', ruc: '1', domicilio: 'D' } });
    render(<LibroReclamacionesPage />);
    rellenar();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar hoja' }));
    expect(await screen.findByText(/Hoja de reclamación 2026-000001/)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('copia a ana@prueba.test');
    const enviado = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(enviado).toMatchObject({ tipo: 'reclamo', bien: 'servicio', documento: '12345678' });
    expect(enviado).not.toHaveProperty('monto');
  });

  it('si el correo no sale pide guardar la constancia, y muestra los errores', async () => {
    responde(false, { message: 'Revisa estos campos: documento' });
    render(<LibroReclamacionesPage />);
    rellenar();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar hoja' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('documento');

    responde(true, { numero: '2026-000002', fecha: '2026-12-01T15:00:00Z', correoEnviado: false, proveedor: {} });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar hoja' }));
    expect(await screen.findByRole('status')).toHaveTextContent(/Imprímela/);
  });

  it('el pie de página enlaza al libro', () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /Libro de Reclamaciones/ })).toHaveAttribute('href', '/libro-de-reclamaciones');
  });

  it('el portal muestra el plazo y envía la respuesta', async () => {
    getReclamos.mockResolvedValue({ success: true, reclamos: [{ _id: 'r1', numero: '2026-000001', tipo: 'reclamo', nombre: 'Ana', email: 'a@b.pe', fecha: '2026-12-01T15:00:00Z', fechaLimite: '2026-12-22', detalle: 'd', pedido: 'p' }] });
    responderReclamo.mockResolvedValue({ message: 'Respuesta enviada' });
    render(<ReclamosAdmin />);
    expect(await screen.findByText(/responder antes del 22\/12\/2026/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Respuesta a la hoja/), { target: { value: 'Resuelto' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuesta' }));
    await waitFor(() => expect(responderReclamo).toHaveBeenCalledWith('r1', 'Resuelto'));
    expect(await screen.findByText('Respuesta enviada')).toBeInTheDocument();
  });
});
