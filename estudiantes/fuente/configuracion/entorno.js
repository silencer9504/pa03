const ruta = require('node:path');
require('dotenv').config({ path: ruta.join(__dirname, '../../.env'), quiet: true });

const pruebas = process.env.NODE_ENV === 'test';
const nombre = pruebas ? process.env.BD_PRUEBAS || 'bd_estudiantes_pruebas' : process.env.BD_NOMBRE || 'bd_estudiantes';

if (pruebas && nombre !== 'bd_estudiantes_pruebas') {
  throw new Error('La base de pruebas debe llamarse bd_estudiantes_pruebas.');
}

module.exports = {
  puerto: Number(process.env.PUERTO || 3001),
  base: {
    host: process.env.BD_HOST || '127.0.0.1',
    port: Number(process.env.BD_PUERTO || 3306),
    user: process.env.BD_USUARIO || 'root',
    password: process.env.BD_CLAVE || '',
    database: nombre,
    charset: 'utf8mb4',
    connectionLimit: 5
  }
};
