const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // your MySQL username
  password: '8341@iare9490@pran',       // your MySQL password
  database: 'blood_network'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected...');
});

module.exports = connection;
