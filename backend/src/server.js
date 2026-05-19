const app = require('./app');
const pool = require('./config/db'); // Memanggil db untuk memastikan koneksi berjalan

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`🚀 Server berjalan di port ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`=================================`);
});