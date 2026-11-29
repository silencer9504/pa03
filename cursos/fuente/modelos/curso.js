const conexion = require('../configuracion/conexion');

async function listar() {
  const [filas] = await conexion.execute('SELECT * FROM cursos ORDER BY id');
  return filas;
}

async function consultar(id) {
  const [filas] = await conexion.execute('SELECT * FROM cursos WHERE id = ?', [id]);
  return filas[0] || null;
}

async function registrar(datos) {
  const [resultados] = await conexion.execute('CALL registrar_curso(?, ?, ?, ?)', [datos.codigo, datos.nombre, datos.creditos, datos.docente]);
  return resultados[0][0];
}

async function actualizar(id, datos) {
  const [resultados] = await conexion.execute('CALL actualizar_curso(?, ?, ?, ?, ?)', [id, datos.codigo, datos.nombre, datos.creditos, datos.docente]);
  return resultados[0][0] || null;
}

async function eliminar(id) {
  const [resultados] = await conexion.execute('CALL eliminar_curso(?)', [id]);
  return resultados[0][0].eliminados > 0;
}

module.exports = { listar, consultar, registrar, actualizar, eliminar };
