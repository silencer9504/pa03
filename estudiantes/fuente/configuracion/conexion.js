const mysql = require('mysql2/promise');
const entorno = require('./entorno');

module.exports = mysql.createPool(entorno.base);
