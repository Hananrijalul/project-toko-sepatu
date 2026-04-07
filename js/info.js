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
