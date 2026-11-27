const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'diana1059',
  database: 'biblioteca'
});

db.query('SELECT 1')
  .then(function () {
    console.log('Conectado a MySQL');
  })
  .catch(function (error) {
    console.log('Error al conectar a MySQL:', error);
  });

module.exports = db;