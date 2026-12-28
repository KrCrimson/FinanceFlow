/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/integration/reclamos.itest.js
 * Capa / módulo ...: Pruebas de integración
 * Función .........: Libro de Reclamaciones contra una base real en memoria; solo se simula el envío de correo.
 * Norma ...........: Ley 29571, art. 150; DS 011-2011-PCM y sus cambios (Libro de Reclamaciones)
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'testsecretkey1234567890';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const correo = require('../utils/correo');

let mongod;
let app;
let Reclamo;
let Usuario;
let envio;

const hoja = {
  tipo: 'reclamo', nombre: 'Ana Pérez', documento: '12345678', domicilio: 'Calle 1', email: 'ana@prueba.test',
  bien: 'servicio', descripcionBien: 'Plan', detalle: '<script>alert(1)</script> no funcionó', pedido: 'Que funcione',
};
const enviar = (datos) => request(app).post('/api/reclamaciones').send(datos);

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  app = require('../app');
  Reclamo = require('../database/reclamo.model');
  Usuario = require('../database/usuario.model');
  await Reclamo.init();
});

beforeEach(() => {
  envio = jest.spyOn(correo, 'enviarCorreo').mockResolvedValue('Brevo');
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

describe('Libro de Reclamaciones', () => {
  it('sin cuenta: numera en orden y manda la copia al consumidor y al proveedor', async () => {
    const uno = await enviar(hoja);
    const dos = await enviar({ ...hoja, tipo: 'queja' });
    expect(uno.status).toBe(201);
    expect(uno.body.numero).toMatch(/^\d{4}-000001$/);
    expect(dos.body.numero).toMatch(/000002$/);
    expect(uno.body.correoEnviado).toBe(true);
    const [copia, aviso] = envio.mock.calls.map(([m]) => m);
    expect(copia.para).toBe('ana@prueba.test');
    expect(aviso.para).toBe('financeflowvalt@gmail.com');
    expect(copia.responderA).toBe('financeflowvalt@gmail.com');
    expect(copia.html).toContain(uno.body.numero);
    expect(copia.html).not.toContain('<script>');
  });

  it('con datos incompletos no registra nada', async () => {
    const antes = await Reclamo.countDocuments();
    const res = await enviar({ ...hoja, documento: '', detalle: undefined });
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/documento.*detalle/);
    expect(await Reclamo.countDocuments()).toBe(antes);
  });

  it('si el correo falla, la hoja queda registrada y se avisa', async () => {
    envio.mockRejectedValue(new Error('sin proveedor'));
    const res = await enviar(hoja);
    expect(res.status).toBe(201);
    expect(res.body.correoEnviado).toBe(false);
    expect(await Reclamo.exists({ numero: res.body.numero })).toBeTruthy();
  });

  it('solo un administrador la ve y responde, una sola vez y solo si el correo sale', async () => {
    const jefa = await Usuario.create({ nombre: 'Jefa', email: 'jefa@prueba.test', passwordHash: 'x', rol: 'admin' });
    const otra = await Usuario.create({ nombre: 'Otra', email: 'otra@prueba.test', passwordHash: 'x' });
    const como = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: u._id.toString(), mfa: true }, process.env.JWT_SECRET)}` });
    expect((await request(app).get('/api/admin/reclamos').set(como(otra))).status).toBe(403);

    const lista = await request(app).get('/api/admin/reclamos').set(como(jefa));
    const { _id, fechaLimite } = lista.body.reclamos[0];
    expect(fechaLimite).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const responder = () => request(app).post(`/api/admin/reclamos/${_id}/responder`).set(como(jefa)).send({ respuesta: 'Resuelto' });

    envio.mockRejectedValueOnce(new Error('caído'));
    expect((await responder()).status).toBe(502);
    expect((await Reclamo.findById(_id)).respondidoEn).toBeUndefined();
    expect((await responder()).status).toBe(200);
    expect((await Reclamo.findById(_id)).respuesta).toBe('Resuelto');
    expect((await responder()).status).toBe(409);
  });

  it('a Brevo y a Resend se les dice a quién responder', async () => {
    envio.mockRestore();
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    const antes = { ...process.env };
    const fetchReal = global.fetch;
    Object.assign(process.env, { BREVO_API_KEY: 'prueba', RESEND_API_KEY: 'prueba' });
    global.fetch = jest.fn()
      .mockResolvedValueOnce({ ok: false, status: 401 })
      .mockResolvedValueOnce({ ok: true });
    await correo.enviarCorreo({ para: 'a@b.test', asunto: 'x', html: 'x', responderA: 'yo@prueba.test' });
    const [brevo, resend] = global.fetch.mock.calls.map(([, o]) => JSON.parse(o.body));
    expect(brevo.replyTo).toEqual({ email: 'yo@prueba.test' });
    expect(resend.reply_to).toBe('yo@prueba.test');
    global.fetch = fetchReal;
    process.env = antes;
  });

  it('el plazo son 15 días hábiles contados en hora de Perú', () => {
    const { fechaLimite } = require('../controllers/reclamos.controller');
    // Lunes 30-nov-2026 a las 8 p. m. en Perú (ya es martes en UTC): 15 hábiles después es lunes 21-dic
    expect(fechaLimite('2026-12-01T01:00:00Z')).toBe('2026-12-21');
  });
});
