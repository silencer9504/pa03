const conexion = require('../configuracion/conexion');

async function listar() {
  const [filas] = await conexion.execute('SELECT * FROM estudiantes ORDER BY id');
  return filas;
}

async function consultar(id) {
  const [filas] = await conexion.execute('SELECT * FROM estudiantes WHERE id = ?', [id]);
  return filas[0] || null;
}

async function registrar(datos) {
  const [resultados] = await conexion.execute('CALL registrar_estudiante(?, ?, ?, ?, ?)', [datos.codigo, datos.nombres, datos.apellidos, datos.correo, datos.carrera]);
  return resultados[0][0];
}

async function actualizar(id, datos) {
  const [resultados] = await conexion.execute('CALL actualizar_estudiante(?, ?, ?, ?, ?, ?)', [id, datos.codigo, datos.nombres, datos.apellidos, datos.correo, datos.carrera]);
  return resultados[0][0] || null;
}

async function eliminar(id) {
  const [resultados] = await conexion.execute('CALL eliminar_estudiante(?)', [id]);
  return resultados[0][0].eliminados > 0;
}

module.exports = { listar, consultar, registrar, actualizar, eliminar };
