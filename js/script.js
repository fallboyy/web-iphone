// Toggle class active untuk Hamburger Menu
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu').onclick = (e) => {
    e.preventDefault(); // Mencegah reload jika href="#"
    navbarNav.classList.toggle('active');
};

// Toggle class active untuk Search Form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-btn').onclick = (e) => {
    e.preventDefault();
    searchForm.classList.toggle('active');
    searchBox.focus(); // Langsung fokus ke kotak pencarian
};

// Toggle class active untuk Shopping Cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-btn').onclick = (e) => {
    e.preventDefault();
    shoppingCart.classList.toggle('active');
};


// Klik di luar elemen untuk menutup sidebar
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-btn');
const sc = document.querySelector('#shopping-cart-btn');

document.addEventListener('click', function(e) {
    // Tutup Nav Menu
    if(!hm.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
    // Tutup Search
    if(!sb.contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
    // Tutup Shopping Cart
    if(!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
        shoppingCart.classList.remove('active');
    }
});
// Database sederhana untuk keranjang
let cart = [];
const cartContainer = document.querySelector('#cart-items-container');
const totalPriceDisplay = document.querySelector('#total-price');
const checkoutBtn = document.querySelector('#checkout-wa');

// 1. Fungsi Tambah ke Keranjang
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.onclick = (e) => {
        e.preventDefault();
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));

        // Cek jika barang sudah ada
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        // Notifikasi Berhasil
        alert(`${name} berhasil ditambahkan ke keranjang!`);
        
        renderCart();
    };
});

// 2. Fungsi Render (Menampilkan) Keranjang
function renderCart() {
    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="item-detail">
                    <h3>${item.name}</h3>
                    <div class="item-price">${item.quantity} x IDR ${item.price.toLocaleString('id-ID')}</div>
                </div>
                <i data-feather="trash-2" class="remove-item" onclick="removeItem(${index})"></i>
            </div>
        `;
    });

    totalPriceDisplay.innerText = `IDR ${total.toLocaleString('id-ID')}`;
    feather.replace(); // Refresh ikon trash
}

// 3. Fungsi Hapus Item
function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

// 4. Fungsi Checkout ke WhatsApp
checkoutBtn.onclick = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong!");
        return;
    }

    const phoneNumber = "6281249554812"; // GANTI DENGAN NOMOR WA ANDA (Gunakan kode negara 62)
    let message = "Halo Fall Store, saya ingin memesan:\n\n";
    
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.name} (${item.quantity}x)\n`;
        total += item.price * item.quantity;
    });

    message += `\n*Total Harga: IDR ${total.toLocaleString('id-ID')}*`;
    message += `\n\nMohon segera diproses ya, terima kasih!`;

    // Encode message untuk URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Buka WhatsApp di tab baru
    window.open(whatsappURL, '_blank');
};