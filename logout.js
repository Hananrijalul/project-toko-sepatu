// Fungsi Logout
const logoutButton = document.getElementById('logout-button');
if (logoutButton) {
    logoutButton.addEventListener('click', function (event) {
        event.preventDefault(); // Mencegah link berpindah halaman

        // --- PERUBAHAN DI SINI ---
        // Hapus status login dan semua data yang terkait dengan sesi pengguna
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('cart'); // Menghapus data keranjang
        localStorage.removeItem('checkoutItems'); // Menghapus data item checkout
        localStorage.removeItem('transactionHistory'); // Menghapus data riwayat transaksi
        // Data pengguna (profil) sengaja tidak dihapus agar saat login kembali, profilnya masih ada.

        // Beri notifikasi dan arahkan ke halaman utama
        alert('Anda telah berhasil logout.');
        window.location.href = 'Home.html';
    });
}

// Fungsi ganti foto
function gantiFoto(input) {
    if (input.files && input.files[0]) {
        var reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('previewFoto').src = e.target.result;
        }
        reader.readAsDataURL(input.files[0]);
    }
}

// Menjalankan kode setelah semua konten halaman dimuat
document.addEventListener('DOMContentLoaded', function () {
    // Logika untuk Tab switcher
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();

            tabPanes.forEach(pane => pane.classList.remove('active'));
            tabButtons.forEach(btn => btn.classList.remove('active'));

            const targetPaneId = button.getAttribute('data-target');
            document.getElementById(targetPaneId).classList.add('active');
            button.classList.add('active');
        });
    });

    // --- LOGIKA UNTUK MENGISI DATA PROFIL ---
    // Ambil data pengguna dari localStorage
    const userDataString = localStorage.getItem('userData');

    if (userDataString) {
        const userData = JSON.parse(userDataString);

        // Isi data di tab "Profile"
        const profileNamaInput = document.getElementById('profileNama');
        if (profileNamaInput) {
            profileNamaInput.value = userData.namaLengkap;
        }

        // Isi data di tab "Akun"
        const accountEmailInput = document.getElementById('accountEmail');
        if (accountEmailInput) {
            accountEmailInput.value = userData.email;
        }

        const accountPasswordInput = document.getElementById('accountPassword');
        if (accountPasswordInput) {
            accountPasswordInput.value = userData.password;
        }
    }
});