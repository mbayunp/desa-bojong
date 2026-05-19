const mysql = require('mysql2/promise');
require('dotenv').config();

// Membuat connection pool untuk efisiensi database
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test koneksi
pool.getConnection()
  .then((connection) => {
    console.log('✅ Database MySQL berhasil terkoneksi!');
    connection.release();
  })
  .catch((err) => {
    console.error('❌ Gagal koneksi ke database:', err.message);
  });

module.exports = pool;