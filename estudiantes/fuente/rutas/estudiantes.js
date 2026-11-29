const express = require('express');
const controlador = require('../controladores/estudiante');
const { validarId, validarDatos } = require('../validaciones');
const rutas = express.Router();

function comprobarDatos(solicitud, respuesta, siguiente) {
  const mensaje = validarDatos(solicitud.body);
  if (mensaje) {
    return respuesta.status(400).json({ mensaje });
  }
  siguiente();
}

rutas.param('id', (solicitud, respuesta, siguiente, id) => {
  if (!validarId(id)) {
    return respuesta.status(400).json({ mensaje: 'El ID debe ser un entero positivo válido.' });
  }
  siguiente();
});

rutas.get('/', controlador.listar);
rutas.get('/:id', controlador.consultar);
rutas.post('/', comprobarDatos, controlador.registrar);
rutas.put('/:id', comprobarDatos, controlador.actualizar);
rutas.delete('/:id', controlador.eliminar);

module.exports = rutas;
