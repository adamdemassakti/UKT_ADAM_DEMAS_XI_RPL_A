const API_URL = 'http://localhost:3000/api/alat';
async function loadAlatData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        console.log('Data alat berhasil ditarik ke frontend:', data);
        const tableBody = document.querySelector('#tabel-alat');

        if (tableBody) {
            tableBody.innerHTML = '';

            if (data.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="5" class="text-center py-4 text-gray-500">Belum ada data alat di database.</td>
                    </tr>
                `;
                return;
            }

            data.forEach((alat, index) => {
                const row = `
                    <tr class="border-b hover:bg-gray-50">
                        <td class="py-2 px-4 border text-center">${index + 1}</td>
                        <td class="py-2 px-4 border">${alat.nama_alat}</td>
                        <td class="py-2 px-4 border text-center">
                            <span class="px-2 py-1 text-xs font-semibold rounded ${alat.kondisi === 'Baik' ?
                        'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}">
                                ${alat.kondisi}
                            </span>
                        </td>
                        <td class="py-2 px-4 border text-center">${alat.stok}</td>
                        <td class="py-2 px-4 border">${alat.lokasi}</td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        }
    } catch (err) {
        console.error('Gagal mengambil data dari backend:', err);
        const tableBody = document.querySelector('#tabel-alat');
        if (tableBody) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center py-4 text-red-500">Gagal terhubung ke server backend/database.</td>
                </tr>
            `;
        }
    }
}

document.addEventListener('DOMContentLoaded', loadAlatData);