
document.addEventListener('DOMContentLoaded', () => {
    // --- Logika untuk Filter ---
    const filterButtons = document.querySelectorAll('.filter-btn button');
    const productCards = document.querySelectorAll('.produk-container .card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filter = button.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'semua' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- TAMBAHAN: Logika untuk Mengatur Link Produk ---
    const productLinks = document.querySelectorAll('.product-link');

    productLinks.forEach(link => {
        // Temukan elemen .card terdekat sebagai parent
        const card = link.closest('.card');
        // Ambil ID dari atribut data-id
        const productId = card.dataset.id;
        
        // Jika ID ada, ubah href link-nya
        if (productId) {
            link.href = `tampilan produk.html?id=${productId}`;
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // --- Logika untuk Filter Produk ---
    const filterButtons = document.querySelectorAll('.filter-btn button');
    const productCards = document.querySelectorAll('.produk-container .card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filter = button.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'semua' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- BAGIAN PENTING YANG HILANG: Logika untuk Mengatur Link Produk ---
    // Kode ini akan mencari semua link produk di halaman
    const productLinks = document.querySelectorAll('.product-link');

    productLinks.forEach(link => {
        // Dari setiap link, cari kartu produk (.card) terdekat
        const card = link.closest('.card');
        
        // Ambil ID unik produk dari atribut 'data-id' yang sudah kita pasang di HTML
        const productId = card.dataset.id;
        
        // Jika ID-nya ada, ubah alamat link (href) menjadi dinamis
        if (productId) {
            link.href = `tampilan produk.html?id=${productId}`;
        }
    });

    // Menambahkan logika yang sama untuk kartu yang tidak dibungkus link <a>
    // Ini akan membungkus seluruh kartu dengan link jika belum ada
    productCards.forEach(card => {
        // Cek apakah kartu sudah punya link <a> di dalamnya
        if (!card.querySelector('a.product-link')) {
            const productId = card.dataset.id;
            if (productId) {
                const link = document.createElement('a');
                link.href = `tampilan produk.html?id=${productId}`;
                link.classList.add('product-link');
                link.style.textDecoration = 'none'; // Agar tidak ada garis bawah
                link.style.color = 'inherit'; // Agar warna teks sama

                // Pindahkan semua isi kartu ke dalam link
                while(card.firstChild) {
                    link.appendChild(card.firstChild);
                }
                // Masukkan link yang sudah berisi semua elemen kembali ke dalam kartu
                card.appendChild(link);
            }
        }
    });
});