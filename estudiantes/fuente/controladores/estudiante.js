const modelo = require('../modelos/estudiante');
const { normalizar } = require('../validaciones');

async function listar(solicitud, respuesta) {
  respuesta.status(200).json(await modelo.listar());
}

async function consultar(solicitud, respuesta) {
  const registro = await modelo.consultar(Number(solicitud.params.id));
  if (!registro) {
    return respuesta.status(404).json({ mensaje: 'Estudiante no encontrado.' });
  }
  respuesta.status(200).json(registro);
}

async function registrar(solicitud, respuesta) {
  const registro = await modelo.registrar(normalizar(solicitud.body));
  respuesta.status(201).json({ mensaje: 'Estudiante registrado.', datos: registro });
}

async function actualizar(solicitud, respuesta) {
  const registro = await modelo.actualizar(Number(solicitud.params.id), normalizar(solicitud.body));
  if (!registro) {
    return respuesta.status(404).json({ mensaje: 'Estudiante no encontrado.' });
  }
  respuesta.status(200).json({ mensaje: 'Estudiante actualizado.', datos: registro });
}

async function eliminar(solicitud, respuesta) {
  const eliminado = await modelo.eliminar(Number(solicitud.params.id));
  if (!eliminado) {
    return respuesta.status(404).json({ mensaje: 'Estudiante no encontrado.' });
  }
  respuesta.status(200).json({ mensaje: 'Estudiante eliminado.' });
}

module.exports = { listar, consultar, registrar, actualizar, eliminar };
