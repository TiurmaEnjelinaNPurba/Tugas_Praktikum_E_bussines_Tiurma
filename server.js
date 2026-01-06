// Import express
const express = require('express');

// Inisialisasi app
const app = express();
const port = 3000;

// Middleware JSON
app.use(express.json());

// =============================
// DATA KARYAWAN (SIMULASI DB)
// =============================
let karyawan = [
  { id: 1, nama: 'Budi Santoso', jabatan: 'Staff IT', departemen: 'Teknologi Informasi' },
  { id: 2, nama: 'Siti Aminah', jabatan: 'HRD', departemen: 'Sumber Daya Manusia' }
];

// =============================
// ROUTE CEK SERVER
// =============================
app.get('/', (req, res) => {
  res.send('API Karyawan berjalan');
});

// =============================
// GET SEMUA DATA
// =============================
app.get('/api/karyawan', (req, res) => {
  res.json(karyawan);
});

// =============================
// GET DATA BY ID
// =============================
app.get('/api/karyawan/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = karyawan.find(k => k.id === id);

  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ message: 'Karyawan tidak ditemukan' });
  }
});

// =============================
// POST TAMBAH DATA
// =============================
app.post('/api/karyawan', (req, res) => {
  const { nama, jabatan, departemen } = req.body;

  const newData = {
    id: karyawan.length + 1,
    nama,
    jabatan,
    departemen
  };

  karyawan.push(newData);
  res.status(201).json(newData);
});

// =============================
// PUT UPDATE DATA
// =============================
app.put('/api/karyawan/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, jabatan, departemen } = req.body;

  const index = karyawan.findIndex(k => k.id === id);

  if (index !== -1) {
    karyawan[index] = { id, nama, jabatan, departemen };
    res.json(karyawan[index]);
  } else {
    res.status(404).json({ message: 'Karyawan tidak ditemukan' });
  }
});

// =============================
// DELETE DATA
// =============================
app.delete('/api/karyawan/:id', (req, res) => {
  const id = parseInt(req.params.id);
  karyawan = karyawan.filter(k => k.id !== id);

  res.json({ message: 'Data berhasil dihapus' });
});

// =============================
// JALANKAN SERVER
// =============================
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
