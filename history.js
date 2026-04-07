// history.js

document.addEventListener('DOMContentLoaded', () => {
    const historyContainer = document.getElementById('history-container');
    const emptyHistoryMessage = document.getElementById('empty-history');

    // Ambil data riwayat dari localStorage
    const transactionHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];

    if (transactionHistory.length === 0) {
        // Tampilkan pesan jika tidak ada riwayat
        emptyHistoryMessage.style.display = 'block';
    } else {
        // Tampilkan setiap transaksi, dari yang terbaru ke terlama
        transactionHistory.reverse().forEach(transaction => {
            
            // Format tanggal agar lebih mudah dibaca
            const formattedDate = new Date(transaction.date).toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Buat HTML untuk daftar produk dalam transaksi ini
            const itemsHtml = transaction.items.map(item => `
                <div class="product-item">
                    <img src="${item.gambar}" alt="${item.nama}">
                    <div class="product-details">
                        <div class="name">${item.nama}</div>
                        <div class="qty">Jumlah: ${item.quantity} | Ukuran: ${item.ukuran}</div>
                    </div>
                </div>
            `).join('');

            // Buat kartu HTML untuk seluruh transaksi
            const transactionCard = document.createElement('div');
            transactionCard.className = 'transaction-card';
            transactionCard.innerHTML = `
                <div class="card-header">
                    <span class="date">${formattedDate}</span>
                    <span class="total">${transaction.total}</span>
                </div>
                <div class="card-body">
                    <p><strong>Metode Pembayaran:</strong> ${transaction.paymentMethod}</p>
                    <p><strong>Nama Pelanggan:</strong> ${transaction.customer.name}</p>
                    <p><strong>Alamat Pengiriman:</strong> ${transaction.customer.address}, ${transaction.customer.kelurahan}, ${transaction.customer.kecamatan}, ${transaction.customer.kota}, ${transaction.customer.provinsi} ${transaction.customer.kodepos}</p>
                    
                    <div class="items-list">
                        <h4 class="items-list-title">Barang yang Dibeli:</h4>
                        ${itemsHtml}
                    </div>
                </div>
            `;
            
            // Tambahkan kartu transaksi ke dalam kontainer
            historyContainer.appendChild(transactionCard);
        });
    }
});