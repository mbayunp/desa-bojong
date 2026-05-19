const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors()); // Mengizinkan frontend mengakses API
app.use(express.json()); // Memparsing request body berformat JSON
app.use(express.urlencoded({ extended: true })); // Memparsing form data

// Folder uploads dibuat public agar bisa diakses (misal untuk foto/dokumen)
app.use('/uploads', express.static('src/uploads'));

// Default Route / Sanity Check
app.get('/', (req, res) => {
  res.json({ 
    status: 'success', 
    message: 'API Sistem Desa Bojong Berjalan Normal 🚀' 
  });
});

// TODO: Import dan gunakan routes di sini nanti
// app.use('/api/auth', authRoutes);
// app.use('/api/warga', wargaRoutes);

module.exports = app;