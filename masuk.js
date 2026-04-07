document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Mencegah form mengirim data

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Ambil data pengguna dari localStorage
    const userDataString = localStorage.getItem('userData');
    
    if (!userDataString) {
        alert('Tidak ada data pendaftaran yang ditemukan. Silakan daftar terlebih dahulu.');
        return;
    }

    const userData = JSON.parse(userDataString);

    // Validasi email dan password
    if (email === userData.email && password === userData.password) {
        // Simulasikan login berhasil
        alert('Login berhasil! Anda akan diarahkan ke Halaman Utama.');

        // Simpan status login di localStorage
        localStorage.setItem('isLoggedIn', 'true');

        // Arahkan pengguna ke halaman utama
        window.location.href = 'Home.html';
    } else {
        alert('Email atau password yang Anda masukkan salah!');
    }
});