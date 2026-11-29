const express = require('express');
const rutas = require('./rutas/estudiantes');
const aplicacion = express();

aplicacion.disable('x-powered-by');
aplicacion.use(express.json({ limit: '16kb' }));
aplicacion.use('/estudiantes', rutas);
aplicacion.use((solicitud, respuesta) => {
  respuesta.status(404).json({ mensaje: 'Ruta no encontrada.' });
});
aplicacion.use((error, solicitud, respuesta, siguiente) => {
  if (respuesta.headersSent) {
    return siguiente(error);
  }
  if (error.code === 'ER_DUP_ENTRY') {
    return respuesta.status(409).json({ mensaje: 'El código ya está registrado.' });
  }
  if (error.type === 'entity.parse.failed') {
    return respuesta.status(400).json({ mensaje: 'El cuerpo JSON no es válido.' });
  }
  if (error.type === 'entity.too.large') {
    return respuesta.status(400).json({ mensaje: 'El cuerpo JSON supera el tamaño permitido.' });
  }
  respuesta.status(500).json({ mensaje: 'No se pudo completar la operación.' });
});

module.exports = aplicacion;
