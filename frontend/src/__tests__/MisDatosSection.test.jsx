/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: frontend/src/__tests__/MisDatosSection.test.jsx
 * Capa / módulo ...: Frontend · Pruebas
 * Función .........: Comprueba la descarga de datos y el permiso del escáner.
 * Casos de uso ....: CU-12 Gestionar información de perfil
 * Depende de ......: frontend/src/components/MisDatosSection.jsx
 * Lo usan .........: (ejecución de pruebas)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MisDatosSection from '../components/MisDatosSection';
import { exportarDatos, cambiarPermisoOcr } from '../services/userService';

jest.mock('../services/userService');

describe('MisDatosSection', () => {
  beforeEach(() => jest.clearAllMocks());

  it('descarga los datos en un archivo JSON', async () => {
    exportarDatos.mockResolvedValue({ cuenta: { nombre: 'Ana' } });
    URL.createObjectURL = jest.fn(() => 'blob:x');
    URL.revokeObjectURL = jest.fn();
    const clic = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () { clic.archivo = this.download; });
    render(<MisDatosSection />);
    fireEvent.click(screen.getByRole('button', { name: 'Descargar' }));
    await waitFor(() => expect(clic).toHaveBeenCalledTimes(1));
    expect(clic.archivo).toBe('mis-datos-financeflow.json');
    expect(URL.createObjectURL.mock.calls[0][0].type).toBe('application/json');
    clic.mockRestore();
  });

  it.each([[true, 'Retirar permiso', false], [false, 'Autorizar', true]])(
    'con permiso=%s muestra "%s" y lo cambia',
    async (ocrAutorizado, texto, nuevo) => {
      cambiarPermisoOcr.mockResolvedValue({});
      const onCambio = jest.fn().mockResolvedValue();
      render(<MisDatosSection ocrAutorizado={ocrAutorizado} onCambio={onCambio} />);
      fireEvent.click(screen.getByRole('button', { name: texto }));
      await waitFor(() => expect(onCambio).toHaveBeenCalledTimes(1));
      expect(cambiarPermisoOcr).toHaveBeenCalledWith(nuevo);
    }
  );

  it('muestra el error del servidor', async () => {
    exportarDatos.mockRejectedValue(new Error('Sin conexión'));
    render(<MisDatosSection />);
    fireEvent.click(screen.getByRole('button', { name: 'Descargar' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Sin conexión');
  });
});
