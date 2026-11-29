const aplicacion = require('./aplicacion');
const conexion = require('./configuracion/conexion');
const { puerto } = require('./configuracion/entorno');

async function iniciar() {
  await conexion.execute('SELECT 1');
  const servidor = aplicacion.listen(puerto);
  servidor.once('listening', () => {
    console.log('Servicio de estudiantes disponible en el puerto ' + puerto + '.');
  });
  servidor.on('error', async (error) => {
    console.error(error.code === 'EADDRINUSE'
      ? 'El puerto ' + puerto + ' ya está ocupado. El servicio de estudiantes no se inició.'
      : 'No se pudo iniciar el servicio de estudiantes: ' + error.code);
    await conexion.end();
    process.exitCode = 1;
  });
  for (const senal of ['SIGINT', 'SIGTERM']) {
    process.once(senal, () => {
      servidor.close(async () => {
        await conexion.end();
      });
    });
  }
}

iniciar().catch(async (error) => {
  console.error('No se pudo conectar con MySQL: ' + error.code);
  await conexion.end();
  process.exitCode = 1;
});
