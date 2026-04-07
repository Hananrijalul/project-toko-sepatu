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


// Tambahkan event listener sekali saja
window.addEventListener('scroll', handleScroll);
document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.querySelector('.cart-items');
    const selectAllCheckbox = document.getElementById('select-all');
    const checkoutBtn = document.querySelector('.checkout-btn');

    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number).replace('Rp', 'Rp ');
    };

    const renderCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        // Hapus item lama, tapi jangan hapus header 'Pilih Semua'
        cartItemsContainer.querySelectorAll('.cart-item').forEach(item => item.remove());
        
        if (cart.length === 0) {
            cartItemsContainer.insertAdjacentHTML('beforeend', '<p style="text-align: center; margin: 20px;">Keranjang Anda kosong.</p>');
        } else {
            cart.forEach(item => {
                const cartItemHTML = `
                <div class="cart-item" data-price="${item.harga}" data-id="${item.id}" data-size="${item.ukuran}">
                    <input type="checkbox" class="item-checkbox">
                    <img src="${item.gambar}" alt="${item.nama}">
                    <div class="item-info">
                        <p class="item-title">${item.nama}</p>
                        <p class="item-size-display">Size: ${item.ukuran}</p>
                        <p class="item-price">${formatRupiah(item.harga)}</p>
                    </div>
                    <div class="item-quantity">
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1">
                    </div>
                    <p class="item-total">${formatRupiah(item.harga * item.quantity)}</p>
                    <button class="remove-btn"><i class="fa-solid fa-trash"></i></button>
                </div>
                `;
                cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
            });
        }
        updateCartSummary();
    };
    
    const updateCartSummary = () => {
        let subtotal = 0;
        const shippingCost = 20000;
        const cartItems = document.querySelectorAll('.cart-item');

        cartItems.forEach(item => {
            if (item.querySelector('.item-checkbox').checked) {
                const price = parseFloat(item.getAttribute('data-price'));
                const quantity = parseInt(item.querySelector('.quantity-input').value);
                subtotal += price * quantity;
            }
        });

        document.getElementById('subtotal').textContent = formatRupiah(subtotal);
        const finalTotal = subtotal > 0 ? subtotal + shippingCost : 0;
        document.getElementById('total-price').textContent = formatRupiah(finalTotal);
    };

    const updateLocalStorage = () => {
        const cartItems = document.querySelectorAll('.cart-item');
        let cart = [];
        cartItems.forEach(item => {
             cart.push({
                 id: item.dataset.id,
                 ukuran: item.dataset.size,
                 nama: item.querySelector('.item-title').textContent,
                 harga: parseFloat(item.dataset.price),
                 gambar: item.querySelector('img').src,
                 quantity: parseInt(item.querySelector('.quantity-input').value)
            });
        });
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    // --- Event Listeners ---
    cartItemsContainer.addEventListener('change', (event) => {
        if (event.target.classList.contains('item-checkbox') || event.target.classList.contains('quantity-input')) {
            const itemElement = event.target.closest('.cart-item');
            const price = parseFloat(itemElement.dataset.price);
            const quantity = parseInt(itemElement.querySelector('.quantity-input').value);
            itemElement.querySelector('.item-total').textContent = formatRupiah(price * quantity);
            
            updateCartSummary();
            updateLocalStorage();
        }
    });

    cartItemsContainer.addEventListener('click', (event) => {
        if (event.target.closest('.remove-btn')) {
            event.target.closest('.cart-item').remove();
            updateCartSummary();
            updateLocalStorage();
        }
    });

    selectAllCheckbox.addEventListener('change', () => {
        document.querySelectorAll('.item-checkbox').forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
        updateCartSummary();
    });

    checkoutBtn.addEventListener('click', (event) => {
        event.preventDefault(); // Mencegah link pindah halaman secara default
        
        const itemsToCheckout = [];
        document.querySelectorAll('.cart-item').forEach(item => {
            if (item.querySelector('.item-checkbox').checked) {
                itemsToCheckout.push({
                    id: item.dataset.id,
                    ukuran: item.dataset.size,
                    nama: item.querySelector('.item-title').textContent,
                    harga: parseFloat(item.dataset.price),
                    gambar: item.querySelector('img').src,
                    quantity: parseInt(item.querySelector('.quantity-input').value)
                });
            }
        });

        if (itemsToCheckout.length === 0) {
            alert("Silakan pilih minimal satu produk untuk di-checkout.");
            return;
        }

        // Simpan item yang akan di-checkout ke localStorage
        localStorage.setItem('checkoutItems', JSON.stringify(itemsToCheckout));
        
        // Arahkan ke halaman pembayaran
        window.location.href = "pembayaran.html";
    });

    // Inisialisasi
    renderCart();
});