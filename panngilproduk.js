document.addEventListener('DOMContentLoaded', () => {
    // --- Logika Filter Produk ---
    const filterButtons = document.querySelectorAll('.filter-btn button');
    const productCards = document.querySelectorAll('.produk-container .card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hapus class 'active' dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Tambahkan class 'active' pada tombol yang diklik
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // Tampilkan/sembunyikan kartu sesuai filter
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                card.style.display = (filter === 'semua' || category === filter) ? 'block' : 'none';
            });
        });
    });

    // --- Logika Menyesuaikan Link Produk yang Sudah Ada ---
    const productLinks = document.querySelectorAll('.product-link');

    productLinks.forEach(link => {
        const card = link.closest('.card');
        const productId = card?.dataset.id;

        if (productId) {
            link.href = `tampilan produk.html?id=${productId}`;
        }
    });

    // --- Membungkus Kartu Produk dengan Link Jika Belum Ada ---
    productCards.forEach(card => {
        if (!card.querySelector('a.product-link')) {
            const productId = card.dataset.id;
            if (productId) {
                const link = document.createElement('a');
                link.href = `tampilan produk.html?id=${productId}`;
                link.classList.add('product-link');
                link.style.textDecoration = 'none';
                link.style.color = 'inherit';

                // Pindahkan semua isi .card ke dalam <a>
                while (card.firstChild) {
                    link.appendChild(card.firstChild);
                }

                // Masukkan <a> ke dalam .card
                card.appendChild(link);
            }
        }
    });
});