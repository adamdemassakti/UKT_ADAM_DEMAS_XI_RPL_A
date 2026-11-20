const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. GET: Mengambil semua data peminjaman
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM peminjaman ORDER BY id_peminjaman ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 2. POST: Menambah data peminjaman baru
router.post('/', async (req, res) => {
    try {
        // Tambahkan nilai default kalau dari frontend tidak terkirim
        const {
            id_alat,
            nama_peminjam,
            kelas = '-', // Kalau kosong otomatis diisi '-'
            tanggal_pinjam = new Date(),
            tanggal_kembali = null,
            jumlah = 1,
            status = 'Dipinjam' // Sesuaikan dengan enum status_kembali di DB
        } = req.body;

        const newPeminjaman = await pool.query(
            'INSERT INTO peminjaman (id_alat, nama_peminjam, kelas, tanggal_pinjam, tanggal_kembali, jumlah, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [id_alat, nama_peminjam, kelas, tanggal_pinjam, tanggal_kembali, jumlah, status]
        );
        res.json(newPeminjaman.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;