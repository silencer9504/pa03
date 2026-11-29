const solicitar = require('supertest');
const aplicacion = require('../../fuente/aplicacion');
const conexion = require('../../fuente/configuracion/conexion');
const { base } = require('../../fuente/configuracion/entorno');
const { preparar } = require('../../herramientas/preparar');
const datos = {"codigo":"PRU001","nombres":"Ana","apellidos":"Torres","correo":"ana@utxyz.edu.pe","carrera":"Ingeniería de Sistemas"};

beforeAll(async () => {
  if (base.database !== 'bd_estudiantes_pruebas') {
    throw new Error('Solo se permite limpiar la base de pruebas.');
  }
  await preparar(false);
}, 30000);

beforeEach(async () => {
  await conexion.execute('DELETE FROM estudiantes');
});

afterAll(async () => {
  await conexion.end();
});

async function registrar(cambios = {}) {
  const respuesta = await solicitar(aplicacion).post('/estudiantes').send({ ...datos, ...cambios });
  expect(respuesta.status).toBe(201);
  return respuesta.body.datos;
}

describe('API de estudiantes con MySQL real', () => {
  test('registra y persiste los campos', async () => {
    const registro = await registrar();
    expect(registro).toEqual({ id: expect.any(Number), ...datos });
    const [filas] = await conexion.execute('SELECT * FROM estudiantes WHERE id = ?', [registro.id]);
    expect(filas[0]).toEqual(registro);
  });

  test('lista una colección vacía', async () => {
    const respuesta = await solicitar(aplicacion).get('/estudiantes');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual([]);
  });

  test('lista los registros ordenados por ID', async () => {
    const primero = await registrar();
    const segundo = await registrar({ codigo: 'PRU002' });
    const respuesta = await solicitar(aplicacion).get('/estudiantes');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual([primero, segundo]);
  });

  test('consulta un registro por ID', async () => {
    const registro = await registrar();
    const respuesta = await solicitar(aplicacion).get('/estudiantes/' + registro.id);
    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual(registro);
  });

  test('actualiza todos los campos', async () => {
    const registro = await registrar();
    const actualizados = { ...datos, codigo: 'NUEVO01', nombres: 'Lucía', apellidos: 'Rojas', correo: 'lucia@utxyz.edu.pe', carrera: 'Contabilidad' };
    const respuesta = await solicitar(aplicacion).put('/estudiantes/' + registro.id).send(actualizados);
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.datos).toEqual({ id: registro.id, ...actualizados });
    const consulta = await solicitar(aplicacion).get('/estudiantes/' + registro.id);
    expect(consulta.body).toEqual(respuesta.body.datos);
  });

  test('actualizar sin cambios conserva el registro', async () => {
    const registro = await registrar();
    const respuesta = await solicitar(aplicacion).put('/estudiantes/' + registro.id).send(datos);
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.datos).toEqual(registro);
  });

  test('elimina y deja de encontrar el registro', async () => {
    const registro = await registrar();
    const respuesta = await solicitar(aplicacion).delete('/estudiantes/' + registro.id);
    expect(respuesta.status).toBe(200);
    expect((await solicitar(aplicacion).get('/estudiantes/' + registro.id)).status).toBe(404);
  });

  test.each(['get', 'put', 'delete'])('devuelve 404 para un registro inexistente con %s', async (metodo) => {
    const respuesta = await solicitar(aplicacion)[metodo]('/estudiantes/2147483647').send(datos);
    expect(respuesta.status).toBe(404);
  });

  test.each(["codigo","nombres","apellidos","correo","carrera"])('rechaza la ausencia de %s en POST y PUT', async (campo) => {
    const registro = await registrar();
    const incompletos = { ...datos };
    delete incompletos[campo];
    expect((await solicitar(aplicacion).post('/estudiantes').send(incompletos)).status).toBe(400);
    expect((await solicitar(aplicacion).put('/estudiantes/' + registro.id).send(incompletos)).status).toBe(400);
  });

  test('rechaza un código duplicado al registrar', async () => {
    await registrar();
    const respuesta = await solicitar(aplicacion).post('/estudiantes').send(datos);
    expect(respuesta.status).toBe(409);
    expect(respuesta.body.mensaje).toBe('El código ya está registrado.');
  });

  test('rechaza duplicados al actualizar y conserva los datos', async () => {
    await registrar();
    const segundo = await registrar({ codigo: 'PRU002' });
    const respuesta = await solicitar(aplicacion).put('/estudiantes/' + segundo.id).send(datos);
    expect(respuesta.status).toBe(409);
    expect((await solicitar(aplicacion).get('/estudiantes/' + segundo.id)).body.codigo).toBe('PRU002');
  });

  test('la base impide códigos repetidos sin distinguir mayúsculas', async () => {
    await registrar();
    expect((await solicitar(aplicacion).post('/estudiantes').send({ ...datos, codigo: 'pru001' })).status).toBe(409);
  });

  test.each(['get', 'put', 'delete'])('rechaza IDs inválidos con %s', async (metodo) => {
    for (const id of ['0', '-1', 'abc', '1.5', '2147483648', '1%20OR%201=1']) {
      expect((await solicitar(aplicacion)[metodo]('/estudiantes/' + id).send(datos)).status).toBe(400);
    }
  });

  test('almacena texto SQL como datos sin ejecutarlo', async () => {
    const texto = "Robert'); DROP TABLE estudiantes; --";
    const registro = await registrar({ nombres: texto });
    expect(registro.nombres).toBe(texto);
    expect((await solicitar(aplicacion).get('/estudiantes')).body).toHaveLength(1);
  });

  test('recorta los espacios exteriores', async () => {
    const registro = await registrar({ codigo: '  PRU001  ' });
    expect(registro.codigo).toBe('PRU001');
  });

  test('rechaza un correo incorrecto', async () => {
    const respuesta = await solicitar(aplicacion).post('/estudiantes').send({ ...datos, correo: 'correo-invalido' });
    expect(respuesta.status).toBe(400);
  });
});
