// Fungsi untuk menangani efek scroll pada navbar
let scrolly = 0;
const header = document.querySelector('.navbar');

function handleScroll() {
  if (window.scrollY > 5) {
    header.classList.add('active');
  } else {
    header.classList.remove('active');
  }
  scrolly = window.scrollY;
}
window.addEventListener('scroll', handleScroll);


// --- DATABASE PRODUK LENGKAP ---
// Simpan semua data produk dalam sebuah array.
const semuaProduk = [
  {
    id: 'rebound-v6-low',
    nama: 'Rebound V6 Low Sneakers',
    harga: 'Rp 1.099.000',
    kategori: 'pria',
    gambar: 'aset/Rebound V6 Low Sneakers.png',
    sku: '0888-PUMA001',
    warna: 'White-Taupe'
  },
  {
    id: 'puma-x-harry-potter-easy',
    nama: 'PUMA x HARRY POTTER Easy Rider Sneakers Unisex',
    harga: 'Rp 1.349.250',
    kategori: 'pria',
    gambar: 'aset/Sepatu PUMA-HOOPS-x-HARRY-POTTER hijau.avif',
    sku: '0888-PUMA002',
    warna: 'Hufflepuff Green'
  },
  {
    id: 'rbd-game-low',
    nama: 'RBD Game Low Sneakers',
    harga: 'Rp 1.299.000',
    kategori: 'pria',
    gambar: 'aset/RDB game low sneakers.png',
    sku: '0888-PUMA003',
    warna: 'Black'
  },
  {
    id: 'rbd-game-low-sneakers',
    nama: "RBD Game Low Sneakers",
    harga: 'Rp 1.299.000',
    kategori: 'pria',
    gambar: 'aset/RDB game low sneakers.png',
    sku: '0888-RBD001',
    warna: 'Black'
  },
  {
    id: 'carina-3-women',
    nama: 'Carina 3.0 Sneakers Women',
    harga: 'Rp 799.000',
    kategori: 'wanita',
    gambar: 'aset/carina.png',
    sku: '0888-PUMA004',
    warna: 'White'
  },
  {
    id: 'vs1-metallic-sneakers-unisex',
    nama: "V-S1 Metallic Sneakers Unisex",
    harga: 'Rp 2.199.000',
    kategori: 'wanita',
    gambar: 'aset/metalic.png',
    sku: '0888-VS1001',
    warna: 'Metallic Silver'
  },
  {
    id: 'inhale-essentials-sneakers',
    nama: "Inhale Essentials Sneakers",
    harga: 'Rp 1.799.000',
    kategori: 'wanita',
    gambar: 'aset/Inhale Essentials Sneakers.png',
    sku: '0888-INHALE001',
    warna: 'White-Blue'
  },
  {
    id: 'nike-air-force-1-retro',
    nama: "Nike Air Force 1 Retro",
    harga: 'Rp 2.099.000',
    kategori: 'pria',
    gambar: 'aset/Nike Air Force 1 Retro.png',
    sku: '0888-NIKE001',
    warna: 'White'
  },
  {
    id: 'field-general-sp-x-union-ivory-and-light-orewood-brown',
    nama: "Field General SP x Union Ivory and Light Orewood Brown",
    harga: 'Rp 1.909.000',
    kategori: 'wanita',
    gambar: 'aset/Field General SP x Union Ivory and Light Orewood Brown.png',
    sku: '0888-FIELD001',
    warna: 'Ivory-Brown'
  },
  {
    id: 'puma-x-harry-potter',
    nama: "PUMA x HARRY POTTER",
    harga: 'Rp 2.849.000',
    kategori: 'pria',
    gambar: 'aset/Sepatu PUMA x HARRY POTTER merah.avif',
    sku: '0888-PUMA002',
    warna: 'Gryffindor Red'
  },
  {
    id: 'nike-court-borough-low-recraft',
    nama: "Nike Court Borough Low Recraft",
    harga: 'Rp 799.000',
    kategori: 'wanita',
    gambar: 'aset/nike court.png',
    sku: '0888-NIKE002',
    warna: 'White-Pink'
  },
  {
    id: 'air-jordan-3-retro-pure-money',
    nama: "Air Jordan 3 Retro 'Pure Money'",
    harga: 'Rp 2.229.000',
    kategori: 'anak',
    gambar: 'aset/Air Jordan 3 Retro \'Pure Money\'.png',
    sku: '0888-AIR001',
    warna: 'White'
  },
  {
    id: 'jordan-1-low-rm',
    nama: "Jordan 1 Low RM",
    harga: 'Rp 1.499.000',
    kategori: 'anak',
    gambar: 'aset/Jordan 1 Low RM.png',
    sku: '0888-JORDAN001',
    warna: 'Earth Tones'
  },
  {
    id: 'nike-air-force-1-mid-easyon',
    nama: "Nike Air Force 1 Mid EasyOn",
    harga: 'Rp 1.449.000',
    kategori: 'anak',
    gambar: 'aset/Nike Air Force 1 Mid EasyOn.png',
    sku: '0888-NIKE003',
    warna: 'White'
  },
  {
    id: 'nike-air-force-1-older-kids-boys',
    nama: "Nike Air Force 1 Older Kids' (Boys')",
    harga: 'Rp 1.349.000',
    kategori: 'anak',
    gambar: "aset/Nike Air Force 1 Older Kids' (Boys').png",
    sku: '0888-NIKE004',
    warna: 'White-Blue'
  },
  {
    id: 'nike-blazer-mid-77',
    nama: "Nike Blazer Mid '77",
    harga: 'Rp 1.898.000',
    kategori: 'anak',
    gambar: "aset/Nike Blazer Mid '77.png",
    sku: '0888-NIKE005',
    warna: 'White-Black'
  },
  {
    id: 'nike-pegasus-trail-5',
    nama: "Nike Pegasus Trail 5",
    harga: 'Rp 2.199.000',
    kategori: 'wanita',
    gambar: 'aset/nike pegasus.png',
    sku: '0888-RUNNING001',
    warna: 'White'
  },
  {
    id: 'nike-alphafly-3',
    nama: "Nike Alphafly 3",
    harga: 'Rp 4.089.000',
    kategori: 'pria',
    gambar: 'aset/nike alphafly.png',
    sku: '0888-RUNNING002',
    warna: 'White-Orange'
  },
  {
    id: 'nike-pegasus-trail-5-gore-tex',
    nama: "Nike Pegasus Trail 5 GORE-TEX",
    harga: 'Rp 2.669.000',
    kategori: 'pria',
    gambar: 'aset/nike pegasus trail 5.png',
    sku: '0888-RUNNING003',
    warna: 'Grey-Black'
  },
  {
    id: 'nike-phantom-run-2',
    nama: "Nike Phantom Run 2",
    harga: 'Rp 2.099.000',
    kategori: 'pria',
    gambar: 'aset/nike phantom.png',
    sku: '0888-RUNNING004',
    warna: 'White-Blue'
  },
  {
    id: 'nike-interact-run',
    nama: "Nike Interact Run",
    harga: 'Rp 1.199.000',
    kategori: 'wanita',
    gambar: 'aset/nike interact run.png',
    sku: '0888-RUNNING005',
    warna: 'Ivory-White'
  },
  {
    id: 'softride-enzo-5-running-shoess',
    nama: "Softride Enzo 5 Running Shoess",
    harga: 'Rp 1.099.000',
    kategori: 'wanita',
    gambar: 'aset/Softride Enzo 5 Running Shoes.png',
    sku: '0888-RUNNING006',
    warna: 'White'
  },
  {
    id: 'foreverrun-nitro-2-running-shoes-women',
    nama: "ForeverRun NITRO™ 2 Running Shoes Women",
    harga: 'Rp 2.299.000',
    kategori: 'wanita',
    gambar: 'aset/ForeverRun NITRO™ 2 Running Shoes Women.png',
    sku: '0888-RUNNING007',
    warna: 'White'
  },
  {
    id: 'softride-enzo-5-premium-sneakers-unisex',
    nama: "Softride Enzo 5 Premium Sneakers Unisex",
    harga: 'Rp 1.099.000',
    kategori: 'wanita',
    gambar: 'aset/Softride Enzo 5 Premium Sneakers Unisex.png',
    sku: '0888-RUNNING008',
    warna: 'Black'
  },
  {
    id: 'softride-one4all-running-shoes-men',
    nama: "Softride One4all Running Shoes Men",
    harga: 'Rp 1.099.000',
    kategori: 'pria',
    gambar: 'aset/Softride One4all Running Shoes Men.png',
    sku: '0888-RUNNING009',
    warna: 'Black-Red'
  },
  {
    id: 'fast-r-nitro-elite-2-running-shoes-men',
    nama: "FAST-R NITRO™ Elite 2 Running Shoes Men",
    harga: 'Rp 3.999.000',
    kategori: 'pria',
    gambar: 'aset/FAST-R NITRO™ Elite 2 Running Shoes Men.png',
    sku: '0888-RUNNING010',
    warna: 'Psychedelic Rush'
  },
  {
    id: 'nike-flex-runner-4',
    nama: "Nike Flex Runner 4",
    harga: 'Rp 3.000.000',
    kategori: 'anak',
    gambar: 'aset/Nike Flex Runner 4.png',
    sku: '0888-RUNNING011',
    warna: 'Red'
  },
  {
    id: 'nike-vomero-5',
    nama: "Nike Vomero 5",
    harga: 'Rp 1.999.000',
    kategori: 'anak',
    gambar: 'aset/Nike Vomero 5.png',
    sku: '0888-RUNNING012',
    warna: 'Pink'
  },
  {
    id: 'nike-flex-runner-18-kids',
    nama: "Nike Flex Runner 18 Kids",
    harga: 'Rp 1.000.000',
    kategori: 'anak',
    gambar: 'aset/Nike Flex Runner 18 Kids.png',
    sku: '0888-RUNNING013',
    warna: 'Black'
  },
  {
    id: 'nike-flex-runner-4-kids',
    nama: "Nike Flex Runner 4 Kids",
    harga: 'Rp 2.999.000',
    kategori: 'anak',
    gambar: 'aset/Nike Flex Runner 4 KIDS.png',
    sku: '0888-RUNNING014',
    warna: 'Pink'
  },
  {
    id: 'kruz-profoam-sliptech',
    nama: "Kruz ProFoam SLIPTECH",
    harga: 'Rp 1.500.000',
    kategori: 'anak',
    gambar: 'aset/Kruz ProFoam SLIPTECH.png',
    sku: '0888-RUNNING015',
    warna: 'Black'
  }
];


// --- LOGIKA UTAMA HALAMAN PRODUK ---
document.addEventListener('DOMContentLoaded', () => {
  // Ambil ID produk dari URL (contoh: ?id=rebound-v6-low)
  const urlParams = new URLSearchParams(window.location.search);
  const idProduk = urlParams.get('id');
  const produk = semuaProduk.find(p => p.id === idProduk);

  // Jika produk dengan ID tersebut ditemukan di database kita
  if (produk) {
    // 1. Mengisi detail produk ke dalam elemen-elemen HTML
    document.querySelector('.image-section img').src = produk.gambar;
    document.querySelector('.image-section img').alt = produk.nama;
    document.querySelector('.merek_sepatu').textContent = produk.nama;
    document.querySelector('.sku').textContent = produk.sku;
    document.querySelector('.price').textContent = produk.harga;
    document.querySelector('.color-section .color').textContent = produk.warna;

    // 2. Logika untuk memilih ukuran
    const sizeButtons = document.querySelectorAll('.sizes button');
    sizeButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Hapus kelas 'selected' dari semua tombol ukuran
        sizeButtons.forEach(btn => btn.classList.remove('selected'));
        // Tambahkan kelas 'selected' hanya ke tombol yang baru saja diklik
        button.classList.add('selected');
      });
    });

    // 3. LOGIKA UTAMA: Menambahkan produk ke keranjang saat tombol diklik
    const addToCartButton = document.getElementById('add-to-cart-btn');
    addToCartButton.addEventListener('click', () => {

      // -- PENGECEKAN LOGIN --
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      if (isLoggedIn !== 'true') {
        alert('Anda harus login terlebih dahulu untuk menambahkan produk ke keranjang!');
        window.location.href = 'masuk.html'; // Arahkan ke halaman login
        return; // Hentikan eksekusi jika belum login
      }
      // -- AKHIR PENGECEKAN LOGIN --

      const selectedSizeButton = document.querySelector('.sizes button.selected');

      // Validasi: Pastikan pengguna sudah memilih ukuran sebelum melanjutkan
      if (!selectedSizeButton) {
        alert('Silakan pilih ukuran terlebih dahulu!');
        return; // Hentikan eksekusi fungsi jika ukuran belum dipilih
      }

      const selectedSize = selectedSizeButton.textContent;

      // Ubah harga dari format string "Rp 1.099.000" menjadi angka (integer) 1099000
      const priceAsNumber = parseInt(produk.harga.replace(/[^0-9]/g, ''));

      // Siapkan objek item yang akan dimasukkan ke dalam keranjang
      const itemToAdd = {
        id: `${produk.id}-${selectedSize}`, // Buat ID unik (contoh: 'rebound-v6-low-42') untuk membedakan produk yang sama dengan ukuran berbeda
        nama: produk.nama,
        harga: priceAsNumber,
        gambar: produk.gambar,
        ukuran: selectedSize,
        quantity: 1 // Kuantitas awal saat ditambahkan adalah 1
      };

      // Ambil data keranjang yang sudah ada dari localStorage. Jika tidak ada, buat array kosong.
      let cart = JSON.parse(localStorage.getItem('cart')) || [];

      // Cek apakah item dengan ID unik (produk+ukuran) yang sama sudah ada di keranjang
      const existingItemIndex = cart.findIndex(item => item.id === itemToAdd.id);

      if (existingItemIndex > -1) {
        // Jika item sudah ada, cukup tambahkan kuantitasnya
        cart[existingItemIndex].quantity += 1;
      } else {
        // Jika item belum ada, tambahkan sebagai item baru ke dalam array keranjang
        cart.push(itemToAdd);
      }

      // Simpan kembali array keranjang yang sudah diperbarui ke localStorage
      localStorage.setItem('cart', JSON.stringify(cart));

      // Beri notifikasi kepada pengguna dan arahkan ke halaman keranjang
      alert(`"${produk.nama}" (Ukuran: ${selectedSize}) telah ditambahkan ke keranjang!`);

    });

  } else {
    // Jika ID produk dari URL tidak cocok dengan produk manapun di database
    const container = document.querySelector('.container');
    container.innerHTML = '<h1 style="text-align: center; padding: 50px;">Produk tidak ditemukan.</h1>';
  }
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
