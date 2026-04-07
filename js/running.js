

// window.addEventListener('scroll', handleScroll);
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn button');
    const productCards = document.querySelectorAll('.produk-container .card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hapus kelas 'active' dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Tambahkan kelas 'active' ke tombol yang diklik
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');

                // Jika filter adalah 'semua' atau kategori kartu cocok dengan filter, tampilkan kartu.
                // Jika tidak, sembunyikan.
                if (filter === 'semua' || category === filter) {
                    card.style.display = 'block'; // atau 'grid', 'flex', tergantung layout Anda
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    // --- Logika untuk Mengatur Link Produk ---
    const productLinks = document.querySelectorAll('.product-link');

    productLinks.forEach(link => {
        const card = link.closest('.card');
        const productId = card.dataset.id;
        
        if (productId) {
            link.href = `tampilan produk.html?id=${productId}`;
        }
    });

    // Menambahkan logika yang sama untuk kartu yang tidak dibungkus link <a>
    productCards.forEach(card => {
        if (!card.querySelector('a.product-link')) {
            const productId = card.dataset.id;
            if (productId) {
                const link = document.createElement('a');
                link.href = `tampilan produk.html?id=${productId}`;
                link.classList.add('product-link');
                link.style.textDecoration = 'none';
                link.style.color = 'inherit';

                while(card.firstChild) {
                    link.appendChild(card.firstChild);
                }
                card.appendChild(link);
            }
        }
    });
});


// masuk/daftar
document.addEventListener('DOMContentLoaded', function () {
    const loggedInView = document.getElementById('user-logged-in');
    const loggedOutView = document.getElementById('user-logged-out');

    // Cek status login dari localStorage
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (isLoggedIn) {
        // Jika user sudah login, tampilkan ikon profil, keranjang, dan logout
        loggedInView.style.display = 'flex';
        loggedOutView.style.display = 'none';
    } else {
        // Jika user belum login, tampilkan tombol Daftar dan Masuk
        loggedInView.style.display = 'none';
        loggedOutView.style.display = 'flex';
    }

    // Fungsionalitas Tombol Logout
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', function (event) {
            event.preventDefault(); // Mencegah link berpindah halaman secara default

            // Hapus status login dari penyimpanan
            localStorage.removeItem('isLoggedIn');

            // Beri notifikasi dan arahkan ke halaman login
            alert('Anda telah berhasil logout.');
            window.location.href = 'Home.html';
        });
    }
});
