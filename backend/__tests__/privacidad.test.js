/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/__tests__/privacidad.test.js
 * Capa / módulo ...: Pruebas automáticas
 * Función .........: Comprueba que el servidor no exponga datos personales: orígenes permitidos, registros, recuperación de contraseña y cobros de prueba en producción.
 * Calidad (RNF) ...: RNF-01, RNF-02
 * Casos de uso ....: CU-03 Solicitar recuperación de contraseña
 *                    CU-19 Contratar el Plan Pro
 * Depende de ......: backend/app.js
 *                    backend/database/usuario.model.js
 * Documento .......: SRS FinanceFlow v4.0 (G03-FinanceFlow-FD03), Anexo A – Trazabilidad
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const Usuario = require('../database/usuario.model');
const usuariosService = require('../services/usuarios.service');

const entorno = { ...process.env };
afterEach(() => {
  jest.restoreAllMocks();
  process.env = { ...entorno };
});

describe('CORS', () => {
  const pedir = (origen) => request(app).get('/api/health').set('Origin', origen);

  it.each([
    'https://financeflow-frontend.vercel.app',
    'https://financeflow-frontend-git-mi-rama-sebastians-projects-487d2baa.vercel.app',
  ])('acepta %s', async (origen) => {
    const res = await pedir(origen);
    expect(res.headers['access-control-allow-origin']).toBe(origen);
  });

  it.each([
    'https://financeflow-swart.vercel.app',
    'https://financeflow-frontend-ajeno.vercel.app',
    'https://sistema-balance-ajeno.vercel.app',
  ])('rechaza %s', async (origen) => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const res = await pedir(origen);
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('Registros del servidor', () => {
  it('no escriben el cuerpo de la petición', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    await request(app).post('/api/movimientos').send({ nombre: 'Sueldo secreto', monto: 98765 });
    const salida = JSON.stringify(log.mock.calls);
    expect(salida).toContain('POST /api/movimientos');
    expect(salida).not.toContain('Sueldo secreto');
    expect(salida).not.toContain('98765');
  });
});

describe('Recuperación de contraseña en producción', () => {
  const email = 'ana@prueba.test';
  let usuario;
  let salida;

  beforeEach(() => {
    process.env.NODE_ENV = 'production';
    ['EMAIL_USER', 'EMAIL_PASS', 'BREVO_API_KEY', 'RESEND_API_KEY', 'FRONTEND_URL'].forEach((k) => delete process.env[k]);
    usuario = { _id: 'u1', nombre: 'Ana', email, save: jest.fn().mockResolvedValue(true) };
    jest.spyOn(Usuario, 'findOne').mockResolvedValue(usuario);
    salida = [];
    ['log', 'warn', 'error'].forEach((m) => jest.spyOn(console, m).mockImplementation((...a) => salida.push(a.join(' '))));
  });

  // El envío sigue en segundo plano: esto espera a que termine
  const enSegundoPlano = () => new Promise((r) => setImmediate(r));

  it('responde igual, y sin esperar al correo, exista o no la cuenta', async () => {
    process.env.BREVO_API_KEY = 'clave-de-prueba';
    jest.spyOn(global, 'fetch').mockReturnValue(new Promise(() => {})); // el proveedor nunca contesta
    const conCuenta = await usuariosService.forgotPassword(email);
    Usuario.findOne.mockResolvedValue(null);
    const sinCuenta = await usuariosService.forgotPassword('nadie@prueba.test');
    expect(sinCuenta).toEqual(conCuenta);
    expect(conCuenta).not.toHaveProperty('devResetUrl');
  });

  it('sin ningún proveedor de correo avisa antes de buscar la cuenta', async () => {
    await expect(usuariosService.forgotPassword(email)).rejects.toThrow('no está disponible');
    expect(Usuario.findOne).not.toHaveBeenCalled();
  });

  it('si no se puede enviar el correo, no entrega el enlace, lo anula y no lo registra', async () => {
    process.env.EMAIL_USER = 'envios@prueba.test';
    process.env.EMAIL_PASS = 'clave';
    jest.spyOn(usuariosService, 'createMailTransporter').mockReturnValue({ sendMail: jest.fn().mockRejectedValue(new Error('SMTP caído')) });
    const res = await request(app).post('/api/usuarios/forgot-password').send({ email });
    await enSegundoPlano();
    expect(res.statusCode).toBe(200);
    expect(res.body).not.toHaveProperty('devResetUrl');
    expect(JSON.stringify(res.body)).not.toContain('token=');
    expect(usuario.resetPasswordToken).toBeNull();
    expect(salida.join('\n')).not.toMatch(/token=|ana@prueba\.test/);
  });

  it('envía con Brevo aunque no haya cuenta de Gmail, y el enlace ignora el origen de quien lo pide', async () => {
    process.env.BREVO_API_KEY = 'clave-de-prueba';
    const envio = jest.spyOn(global, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ messageId: 'm1' }) });
    const res = await request(app).post('/api/usuarios/forgot-password').set('Referer', 'https://sitio-ajeno.test/').send({ email });
    expect(res.statusCode).toBe(200);
    expect(res.body).not.toHaveProperty('devResetUrl');
    await enSegundoPlano();
    const html = JSON.parse(envio.mock.calls[0][1].body).htmlContent;
    expect(html).toContain('https://financeflow-frontend.vercel.app/reset-password?token=');
    expect(html).not.toContain('sitio-ajeno');
    expect(salida.join('\n')).not.toMatch(/token=|ana@prueba\.test/);
  });
});

describe('Culqi en producción', () => {
  it('con una llave de prueba no cobra ni activa el plan Pro', async () => {
    const usuario = { _id: 'u1', id: 'u1', email: 'ana@prueba.test', estado: 'activo', esPremium: false, save: jest.fn() };
    jest.spyOn(Usuario, 'findById').mockReturnValue(Object.assign(Promise.resolve(usuario), { select: () => Promise.resolve(usuario) }));
    const envio = jest.spyOn(global, 'fetch');
    const token = jwt.sign({ id: 'u1' }, process.env.JWT_SECRET);
    process.env.NODE_ENV = 'production';
    process.env.CULQI_SECRET_KEY = 'sk_test_clave_de_prueba';
    const res = await request(app).post('/api/pagos/crear-cargo-culqi').set('Authorization', `Bearer ${token}`).send({ token: 'tkn_test_1' });
    expect(res.statusCode).toBe(503);
    expect(envio).not.toHaveBeenCalled();
    expect(usuario.esPremium).toBe(false);
  });
});
