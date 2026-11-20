const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const peminjamanRouter = require('./routes/peminjaman');
app.use('/api/peminjaman', peminjamanRouter);

const alatRouter = require('./routes/alat');
app.use('/api/alat', alatRouter);


// Endpoint lama (bisa dihapus atau dibiarkan, tapi karena di /api/alat sudah di-handle router, yang ini opsional)
app.get('/api/alat-lama', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM alat');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error pada Database');
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server backend berjalan di http://localhost:${PORT}`);
});
