const { Pool } = require('pg');

// Konfigurasi koneksi ke PostgreSQL lokal
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'db_peminjaman_alat',
    password: '123456',
    port: 5432,
});

pool.connect((err) => {
    if (err) {
        console.error('❌ Gagal terhubung ke database PostgreSQL:', err.stack);
    } else {
        console.log('✅ Berhasil terhubung ke database PostgreSQL: db_peminjaman_alat');
    }
});

module.exports = pool;