document.addEventListener('DOMContentLoaded', function () {
    // === LOGIKA BARU UNTUK MENGISI PROFIL OTOMATIS ===
    const userDataString = localStorage.getItem('userData');
    if (userDataString) {
        const userData = JSON.parse(userDataString);
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');

        if (nameInput && userData.namaLengkap) {
            nameInput.value = userData.namaLengkap;
        }
        if (emailInput && userData.email) {
            emailInput.value = userData.email;
        }
    }

    // === LOGIKA BARU UNTUK DROPDOWN KECAMATAN -> DESA ===

    // 1. Data Alamat (Desa di Kecamatan Banyudono)
    const addressData = {
        "Banyudono": [
            "Batan", "Bendan", "Denggungan", "Dukuh", "Jembungan", "Jipangan",
            "Ketaon", "Kuwiran", "Ngaru-aru", "Sambon", "Tanjungsari", "Trayu"
        ]
        // Anda bisa menambahkan data kecamatan lain di sini jika diperlukan
    };

    const kecamatanSelect = document.getElementById('kecamatan');
    const kelurahanSelect = document.getElementById('kelurahan');

    // 2. Fungsi untuk mengisi pilihan desa berdasarkan kecamatan yang dipilih
    function populateKelurahan() {
        const selectedKecamatan = kecamatanSelect.value;
        kelurahanSelect.innerHTML = '<option value="" disabled selected>Pilih Desa</option>'; // Opsi default

        if (addressData[selectedKecamatan]) {
            addressData[selectedKecamatan].forEach(desa => {
                const option = document.createElement('option');
                option.value = desa;
                option.textContent = desa;
                kelurahanSelect.appendChild(option);
            });
        }
    }

    // 3. Panggil fungsi saat halaman dimuat dan saat pilihan kecamatan berubah
    populateKelurahan();
    kecamatanSelect.addEventListener('change', populateKelurahan);


    // --- Logika untuk 5 Kotak Kode Pos ---
    const kodeposBoxes = document.querySelectorAll('.kodepos-box');
    const hiddenKodeposInput = document.getElementById('kodepos');

    kodeposBoxes.forEach((box, index) => {
        box.addEventListener('input', () => {
            if (box.value.length === 1 && index < kodeposBoxes.length - 1) {
                kodeposBoxes[index + 1].focus();
            }
            updateHiddenKodepos();
        });

        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && box.value.length === 0 && index > 0) {
                kodeposBoxes[index - 1].focus();
            }
        });
    });

    function updateHiddenKodepos() {
        let combinedValue = '';
        kodeposBoxes.forEach(box => {
            combinedValue += box.value;
        });
        hiddenKodeposInput.value = combinedValue;
    }

    // --- Sisa kode Anda yang sudah ada ---
    const checkoutItems = JSON.parse(localStorage.getItem('checkoutItems')) || [];

    if (checkoutItems.length === 0) {
        const isInvoiceStep = document.getElementById('step-4').classList.contains('active');
        if (!isInvoiceStep) {
            alert("Tidak ada item untuk di-checkout. Anda akan dikembalikan ke keranjang.");
            window.location.href = 'keranjang.html';
            return;
        }
    }

    const productListEl = document.getElementById('summary-product-list');
    const subtotalEl = document.getElementById('subtotal');
    const shippingCostEl = document.getElementById('shipping-cost');
    const totalCostEl = document.getElementById('total-cost');

    const subtotal = checkoutItems.reduce((sum, item) => sum + (item.harga * item.quantity), 0);

    const formatRupiah = (number) => new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);

    if (productListEl) {
        checkoutItems.forEach(item => {
            const itemHTML = `
                <div class="product-item">
                    <img src="${item.gambar}" alt="${item.nama}" />
                    <div class="product-details">
                        <div class="name">${item.nama} (${item.quantity}x)</div>
                        <div class="desc">Ukuran: ${item.ukuran}</div>
                    </div>
                </div>
            `;
            productListEl.innerHTML += itemHTML;
        });
    }

    const updateCosts = () => {
        const selectedShipping = document.querySelector('input[name="shipping"]:checked');
        const shippingCost = selectedShipping ? parseInt(selectedShipping.value) : 0;

        subtotalEl.textContent = formatRupiah(subtotal);
        shippingCostEl.textContent = formatRupiah(shippingCost);
        totalCostEl.textContent = formatRupiah(subtotal + shippingCost);
    };

    const nextButtons = document.querySelectorAll('.btn[data-next-step]');
    const progressSteps = document.querySelectorAll('.progress-step');
    const sections = document.querySelectorAll('.checkout-section');
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    const paymentButtons = document.querySelectorAll('.payment-button');
    const hiddenPaymentInput = document.getElementById('selected-payment-method');

    const goToStep = (stepNumber) => {
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(`step-${stepNumber}`).classList.add('active');
        progressSteps.forEach(step => {
            const n = parseInt(step.dataset.step);
            step.classList.toggle('active', n <= stepNumber);
        });
    };

    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            const nextStep = button.dataset.nextStep;
            goToStep(nextStep);
        });
    });

    shippingOptions.forEach(option => {
        option.addEventListener('change', () => {
            document.querySelectorAll('.choice-option').forEach(el => el.classList.remove('selected'));
            option.closest('.choice-option').classList.add('selected');
            updateCosts();
        });
    });

    paymentButtons.forEach(button => {
        button.addEventListener('click', () => {
            paymentButtons.forEach(btn => btn.classList.remove('selected'));
            button.classList.add('selected');
            hiddenPaymentInput.value = button.dataset.method;
        });
    });

    document.getElementById('proceed-to-invoice').addEventListener('click', function () {
        const selectedPayment = hiddenPaymentInput.value;
        if (!selectedPayment) {
            alert('Silakan pilih metode pembayaran terlebih dahulu.');
            return;
        }

        const transactionHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];
        const newTransaction = {
            id: new Date().getTime(),
            date: new Date().toISOString(),
            total: totalCostEl.textContent,
            paymentMethod: selectedPayment,
            items: checkoutItems,
            customer: {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                kelurahan: document.getElementById('kelurahan').value,
                kecamatan: document.getElementById('kecamatan').value,
                kota: document.getElementById('kota').value,
                provinsi: document.getElementById('provinsi').value,
                kodepos: document.getElementById('kodepos').value,
            }
        };

        transactionHistory.push(newTransaction);
        localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));

        document.getElementById('invoice-name').textContent = document.getElementById('name').value;
        document.getElementById('invoice-email').textContent = document.getElementById('email').value;
        document.getElementById('invoice-address').textContent = document.getElementById('address').value;
        document.getElementById('invoice-kelurahan').textContent = document.getElementById('kelurahan').value;
        document.getElementById('invoice-kecamatan').textContent = document.getElementById('kecamatan').value;
        document.getElementById('invoice-kota').textContent = document.getElementById('kota').value;
        document.getElementById('invoice-provinsi').textContent = document.getElementById('provinsi').value;
        document.getElementById('invoice-kodepos').textContent = document.getElementById('kodepos').value;
        document.getElementById('invoice-payment').textContent = selectedPayment;
        document.getElementById('invoice-total').textContent = totalCostEl.textContent;

        // --- PERBAIKAN DIMULAI DI SINI ---

        // 1. Ambil keranjang saat ini dan item yang di-checkout
        const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        const checkedOutItems = JSON.parse(localStorage.getItem('checkoutItems')) || [];

        // 2. Buat daftar item yang di-checkout untuk perbandingan (menggunakan ID dan ukuran)
        const checkedOutIdentifiers = new Set(
            checkedOutItems.map(item => `${item.id}-${item.ukuran}`)
        );

        // 3. Filter keranjang, simpan hanya item yang TIDAK di-checkout
        const remainingCart = currentCart.filter(item => {
            const itemIdentifier = `${item.id}-${item.ukuran}`;
            return !checkedOutIdentifiers.has(itemIdentifier);
        });

        // 4. Perbarui localStorage dengan keranjang yang sudah difilter
        if (remainingCart.length > 0) {
            localStorage.setItem('cart', JSON.stringify(remainingCart));
        } else {
            // Jika tidak ada item tersisa, hapus keranjang
            localStorage.removeItem('cart');
        }

        // Hapus hanya item yang di-checkout, bukan seluruh keranjang
        localStorage.removeItem('checkoutItems');

        // --- PERBAIKAN SELESAI ---

        goToStep(4);
    });

    if (document.querySelector('input[name="shipping"]:checked')) {
        document.querySelector('input[name="shipping"]:checked').closest('.choice-option').classList.add('selected');
    }
    updateCosts();
    
});