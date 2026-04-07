let scrolly = 0;
const header = document.querySelector('.navbar');

// Fungsi untuk menangani scroll
function handleScroll() {
    // Jika scrollY lebih dari 5, tambahkan class 'active' ke header
    if (window.scrollY > 5) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }

    // Simpan posisi scroll saat ini ke dalam variabel
    scrolly = window.scrollY;
}

// Tambahkan event listener sekali saja
window.addEventListener('scroll', handleScroll);





// nontifikasi berhasil di simpan
function tampilkanNotifikasi() {
    const notif = document.getElementById("notifBerhasil");
    notif.style.display = "block";

    // Sembunyikan otomatis setelah 3 detik
    setTimeout(() => {
        notif.style.display = "none";
    }, 3000);
}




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







