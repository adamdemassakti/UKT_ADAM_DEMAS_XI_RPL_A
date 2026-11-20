const express = require('express');
const router = express.Router();
const pool = require('../db'); 

// 1. READ (Ambil semua alat)
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM alat ORDER BY id_alat ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// 2. CREATE (Tambah alat)
router.post('/', async (req, res) => {
    try {
        const { nama_alat, kondisi, stok, lokasi } = req.body;
        if (!nama_alat || nama_alat.trim() === '') {
            return res.status(400).json({ message: 'Nama alat wajib diisi!' });
        }
        if (stok === undefined || isNaN(stok) || Number(stok) < 0) {
            return res.status(400).json({ message: 'Stok harus berupa angka minimal 0!' });
        }

        const query = `
            INSERT INTO alat (nama_alat, kondisi, stok, lokasi)
            VALUES ($1, $2, $3, $4) RETURNING *;
        `;
        const values = [nama_alat.trim(), kondisi || 'Baik', Number(stok), lokasi || '-'];
        const result = await pool.query(query, values);

        res.status(201).json({ message: 'Alat berhasil ditambahkan!', data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Gagal menambah alat' });
    }
});

// 3. UPDATE (Edit alat berdasarkan id_alat)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_alat, kondisi, stok, lokasi } = req.body;

        if (!nama_alat || nama_alat.trim() === '') {
            return res.status(400).json({ message: 'Nama alat tidak boleh kosong!' });
        }
        if (stok === undefined || isNaN(stok) || Number(stok) < 0) {
            return res.status(400).json({ message: 'Stok tidak valid (minimal 0)!' });
        }

        const query = `
            UPDATE alat 
            SET nama_alat = $1, kondisi = $2, stok = $3, lokasi = $4
            WHERE id_alat = $5 RETURNING *;
        `;
        const values = [nama_alat.trim(), kondisi, Number(stok), lokasi, id];
        const result = await pool.query(query, values);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Alat tidak ditemukan!' });
        }

        res.json({ message: 'Data alat berhasil diperbarui!', data: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Gagal memperbarui alat' });
    }
});

// 4. DELETE (Hapus alat berdasarkan id_alat)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM alat WHERE id_alat = $1 RETURNING *;', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Alat tidak ditemukan!' });
        }

        res.json({ message: 'Alat berhasil dihapus!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Gagal menghapus alat' });
    }
});

module.exports = router;