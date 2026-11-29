const solicitar = require('supertest');
jest.mock('../../fuente/modelos/estudiante', () => ({
  listar: jest.fn(),
  consultar: jest.fn(),
  registrar: jest.fn(),
  actualizar: jest.fn(),
  eliminar: jest.fn()
}));
const modelo = require('../../fuente/modelos/estudiante');
const aplicacion = require('../../fuente/aplicacion');
const datos = {"codigo":"PRU001","nombres":"Ana","apellidos":"Torres","correo":"ana@utxyz.edu.pe","carrera":"Ingeniería de Sistemas"};

describe('Errores de la API de estudiantes', () => {
  beforeEach(() => jest.resetAllMocks());

  test.each([
    ['get', '/estudiantes', 'listar'],
    ['get', '/estudiantes/1', 'consultar'],
    ['post', '/estudiantes', 'registrar'],
    ['put', '/estudiantes/1', 'actualizar'],
    ['delete', '/estudiantes/1', 'eliminar']
  ])('devuelve 500 ante un fallo en %s %s', async (metodo, ruta, operacion) => {
    modelo[operacion].mockRejectedValue(new Error('Información interna reservada'));
    const respuesta = await solicitar(aplicacion)[metodo](ruta).send(datos);
    expect(respuesta.status).toBe(500);
    expect(respuesta.body).toEqual({ mensaje: 'No se pudo completar la operación.' });
  });

  test('rechaza JSON mal formado', async () => {
    const respuesta = await solicitar(aplicacion).post('/estudiantes').set('Content-Type', 'application/json').send('{');
    expect(respuesta.status).toBe(400);
    expect(respuesta.body.mensaje).toBe('El cuerpo JSON no es válido.');
  });

  test('rechaza cuerpos excesivos', async () => {
    const respuesta = await solicitar(aplicacion).post('/estudiantes').send({ ...datos, codigo: 'x'.repeat(17000) });
    expect(respuesta.status).toBe(400);
  });

  test('responde en JSON para una ruta inexistente', async () => {
    const respuesta = await solicitar(aplicacion).get('/desconocida');
    expect(respuesta.status).toBe(404);
    expect(respuesta.body).toEqual({ mensaje: 'Ruta no encontrada.' });
  });
});
