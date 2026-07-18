// Pangkalan data produk dengan Laluan Relatif (Relative Path) yang betul untuk GitHub Pages
const productsData = {
    eyeshadow: { 
        name: "PILLOW TALK LUXURY PALETTE", 
        badge: "Pillow Talk Luxury Palette!",
        title: "PILLOW TALK LUXURY PALETTE EYESHADOW 5.2G",
        sub: "PILLOW TALK SHADES 5.2G",
        price: 53.00, 
        img: "img/eyeshadow.jpg", 
        stars: 4.8, 
        reviews: "3,120"
    },
    mascara: { 
        name: "PILLOW TALK PUSH UP LASHES!", 
        badge: "Pillow Talk PUSH UP LASHES!",
        title: "PILLOW TALK PUSH UP LASHES! MASCARA SUPER BLACK 10 ML",
        sub: "SUPER BLACK 10 ML",
        price: 29.00, 
        img: "img/mascara.gif", 
        stars: 4.1, 
        reviews: "5,230"
    },
    blusher: { 
        name: "Beauty Blusher Wand", 
        badge: "Pillow Talk Beauty Blusher Wand",
        title: "Charlotte Tilbury Matte Beauty Blusher Wand",
        sub: "Pillow Talk",
        price: 38.00, 
        img: "img/blusher.jpg", 
        stars: 4.1, 
        reviews: "5,230"
    },
    lipstick: { 
        name: "MATTE REVOLUTION LIPSTICK", 
        badge: "Matte Revolution Lipstick!",
        title: "MATTE REVOLUTION NEW! PILLOW TALK LUXURY EDITION 3.5G",
        sub: "LUXURY EDITION 3.5G",
        price: 35.00, 
        img: "img/lipstick.jpg", 
        stars: 4.9, 
        reviews: "8,910"
    },
    contour: { 
        name: "HOLLYWOOD CONTOUR WAND", 
        badge: "Hollywood Contour Wand!",
        title: "HOLLYWOOD CONTOUR WAND LIQUID FINISH 12ML",
        sub: "LIGHT TO MEDIUM 12ML",
        price: 42.00, 
        img: "img/contour.webp", 
        stars: 4.5, 
        reviews: "4,310"
    },
    lipliner: { 
        name: "LIP CHEAT LIP LINER", 
        badge: "Lip Cheat Lip Liner!",
        title: "LIP CHEAT RE-SHAPE & RE-SIZE LIP LINER 1.2G",
        sub: "PILLOW TALK ORIGINAL 1.2G",
        price: 25.00, 
        img: "img/lipliner.webp", 
        stars: 4.7, 
        reviews: "2,650"
    }
};

let activeProductKey = 'eyeshadow';
let selectedQuantity = 0;
let shoppingBag = [];
let activeSlideIndex = 0;

// Tetapkan background Home menggunakan laluan relatif img/ (Jangan guna fail panjang bercampur kod hash unik tempatan)
document.addEventListener("DOMContentLoaded", () => {
    const homePage = document.getElementById('home-page');
    if(homePage) {
        homePage.style.backgroundImage = "url('img/Masterclass-placeholder.jpg')";
    }
});

// Sistem Navigasi Halaman Web
function showSection(sectionId) {
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    if (sectionId === 'product-detail-page') {
        updateProductView(activeProductKey);
    }
    if (sectionId === 'cart-page') {
        buildCartDOM();
    }
}

function selectProduct(productKey) {
    activeProductKey = productKey;
    showSection('product-detail-page');
}

function updateProductView(key) {
    const prod = productsData[key];
    selectedQuantity = 0;

    document.getElementById('dyn-prod-category-title').innerText = prod.name;
    document.getElementById('dyn-prod-sub-badge').innerText = prod.badge;
    document.getElementById('dyn-card-title').innerText = prod.title;
    document.getElementById('dyn-card-sub').innerText = prod.sub;
    document.getElementById('dyn-prod-img').src = prod.img;
    document.getElementById('dyn-qty-display').innerText = selectedQuantity;
    
    const ratingContainer = document.querySelector('.rating-stars span');
    if(ratingContainer) {
        ratingContainer.innerText = `${prod.stars} (${prod.reviews})`;
    }

    refreshBuyButtonPrice(prod.price);
}

function adjustQty(amount) {
    selectedQuantity += amount;
    if (selectedQuantity < 0) selectedQuantity = 0;
    
    document.getElementById('dyn-qty-display').innerText = selectedQuantity;
    refreshBuyButtonPrice(productsData[activeProductKey].price);
}

function refreshBuyButtonPrice(basePrice) {
    const totalPrice = (basePrice * (selectedQuantity || 1)).toFixed(2);
    const prod = productsData[activeProductKey];
    document.getElementById('dyn-buy-button').innerText = `BUY ${prod.name} - USD $${totalPrice}`;
}

function addToCart() {
    if (selectedQuantity === 0) {
        alert("Sila tetapkan kuantiti sekurang-kurangnya 1 item sebelum menekan butang buy.");
        return;
    }

    const prod = productsData[activeProductKey];
    const itemInBag = shoppingBag.find(item => item.id === activeProductKey);

    if (itemInBag) {
        itemInBag.qty += selectedQuantity;
    } else {
        shoppingBag.push({
            id: activeProductKey,
            name: prod.title,
            price: prod.price,
            qty: selectedQuantity
        });
    }

    alert(`Berjaya memasukkan ${selectedQuantity}x ${prod.name} ke dalam LUXURY SHOPPING BAG!`);
    showSection('cart-page');
}

function buildCartDOM() {
    const cartContainer = document.getElementById('cart-items-container');
    const totalSpan = document.getElementById('cart-grand-total');
    if(!cartContainer || !totalSpan) return;
    
    cartContainer.innerHTML = "";

    if (shoppingBag.length === 0) {
        cartContainer.innerHTML = "<p style='text-align:center; font-size:1.2rem; padding: 30px 0;'>Your luxury bag is empty.</p>";
        totalSpan.innerText = "0.00";
        return;
    }

    let calculatedTotal = 0;
    shoppingBag.forEach((item, idx) => {
        let cost = item.price * item.qty;
        calculatedTotal += cost;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>USD $${item.price.toFixed(2)} × ${item.qty}</p>
                    <button class="remove-item-btn" onclick="eraseCartItem(${idx})"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
                <div>
                    <h3 style="font-weight:700;">USD $${cost.toFixed(2)}</h3>
                </div>
            </div>
        `;
    });
    totalSpan.innerText = calculatedTotal.toFixed(2);
}

function eraseCartItem(idx) {
    shoppingBag.splice(idx, 1);
    buildCartDOM();
}

function processOrder(event) {
    event.preventDefault();
    alert("Payment Approved! Order Received. Thank you for registering for the Charlotte Tilbury Campus Tour Campaign!");
    shoppingBag = []; 
    showSection('home-page');
}

function moveSlide(direction) {
    const slides = document.querySelectorAll('.about-slide');
    if(slides.length === 0) return;
    
    slides[activeSlideIndex].classList.remove('active');

    activeSlideIndex += direction;

    if (activeSlideIndex >= slides.length) {
        activeSlideIndex = 0; 
    } else if (activeSlideIndex < 0) {
        activeSlideIndex = slides.length - 1; 
    }

    slides[activeSlideIndex].classList.add('active');
}