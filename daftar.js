// alur daftar
document.getElementById('daftarForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Mencegah form mengirim data secara default

    // Ambil nilai dari setiap input field berdasarkan ID
    const namaLengkap = document.getElementById('namaLengkap').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const konfirmasiPassword = document.getElementById('konfirmasiPassword').value;

    // 1. Validasi format email menggunakan Regular Expression
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Format email yang Anda masukkan tidak valid.');
        return; // Hentikan eksekusi jika email tidak valid
    }

    // 2. Validasi kesamaan password
    if (password !== konfirmasiPassword) {
        alert('Password dan Konfirmasi Password tidak cocok!');
        return; // Hentikan eksekusi jika password tidak cocok
    }

    // Buat objek untuk menyimpan data pengguna
    const user = {
        namaLengkap: namaLengkap,
        email: email,
        password: password
    };

    // Simpan data pengguna ke localStorage dalam bentuk string JSON
    localStorage.setItem('userData', JSON.stringify(user));

    // Simulasikan login berhasil setelah daftar
    localStorage.setItem('isLoggedIn', 'true');

    // Jika semua validasi berhasil
    alert('Pendaftaran berhasil! Anda akan diarahkan ke Halaman Utama.');

    // Arahkan pengguna ke halaman utama setelah daftar
    window.location.href = 'Home.html';
});