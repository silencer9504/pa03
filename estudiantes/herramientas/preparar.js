const fs = require('node:fs/promises');
const ruta = require('node:path');
const mysql = require('mysql2/promise');
const { base } = require('../fuente/configuracion/entorno');

async function ejecutarArchivo(conexion, archivo, nombre) {
  const contenido = (await fs.readFile(ruta.join(__dirname, '../sql', archivo), 'utf8'))
    .replaceAll('bd_estudiantes', nombre);
  let delimitador = ';';
  let sentencia = '';
  for (const linea of contenido.split(/\r?\n/)) {
    if (linea.startsWith('DELIMITER ')) {
      delimitador = linea.slice(10).trim();
      continue;
    }
    sentencia += linea + '\n';
    if (sentencia.trimEnd().endsWith(delimitador)) {
      await conexion.query(sentencia.trimEnd().slice(0, -delimitador.length));
      sentencia = '';
    }
  }
  if (sentencia.trim()) {
    throw new Error('El archivo SQL contiene una sentencia sin cerrar.');
  }
}

async function preparar(incluirDatos = true) {
  if (!['bd_estudiantes', 'bd_estudiantes_pruebas'].includes(base.database)) {
    throw new Error('Nombre de base de datos no permitido.');
  }
  const { database: nombre, connectionLimit: limite, ...opciones } = base;
  const conexion = await mysql.createConnection(opciones);
  try {
    await ejecutarArchivo(conexion, 'estructura.sql', nombre);
    if (incluirDatos) {
      await ejecutarArchivo(conexion, 'datos.sql', nombre);
    }
  } finally {
    await conexion.end();
  }
}

if (require.main === module) {
  preparar().then(() => console.log('Base de estudiantes preparada.')).catch((error) => {
    console.error('No se pudo preparar la base: ' + error.message);
    process.exitCode = 1;
  });
}

module.exports = { preparar };
