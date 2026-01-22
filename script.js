// ????
const products = [
    {
        id: 1,
        name: "AquaPure Pro",
        description: "??????,7?????,????",
        price: 2999,
        features: ["7?????", "????", "????", "APP??"],
        image: "pro"
    },
    {
        id: 2,
        name: "AquaPure Max",
        description: "??????,10?????,?????",
        price: 3999,
        features: ["10?????", "?????", "UV??", "????"],
        image: "max"
    },
    {
        id: 3,
        name: "AquaPure Ultra",
        description: "??????,12?????,?????",
        price: 4999,
        features: ["12?????", "?????", "????", "????"],
        image: "ultra"
    },
    {
        id: 4,
        name: "AquaPure Mini",
        description: "??????,5?????,?????",
        price: 1999,
        features: ["5?????", "????", "????", "????"],
        image: "mini"
    },
    {
        id: 5,
        name: "AquaPure Family",
        description: "??????,8?????,?????",
        price: 3499,
        features: ["8?????", "?????", "???", "????"],
        image: "family"
    },
    {
        id: 6,
        name: "AquaPure Office",
        description: "??????,6?????,??????",
        price: 2499,
        features: ["6?????", "????", "????", "????"],
        image: "office"
    }
];

// ?????
let cart = [];

// DOM??
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const navCart = document.querySelector('.nav-cart');
const closeCart = document.querySelector('.close-cart');

// ???
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    updateCartDisplay();
});

// ????
function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image-container">
                <div class="product-image-placeholder"></div>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price.toLocaleString()}</div>
            <ul class="product-features">
                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <button class="btn-primary add-to-cart" data-product-id="${product.id}">
                ?????
            </button>
        `;
        
        // ????????????
        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart')) {
                window.location.href = `product-detail.html?id=${product.id}`;
            }
        });
        
        productsGrid.appendChild(productCard);
    });
}

// ???????
function setupEventListeners() {
    // ?????
    navCart.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });
    
    // ?????
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    // ????????
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-product-id'));
            addToCart(productId);
        }
    });
    
    // ??????
    const heroButtons = document.querySelectorAll('.hero-buttons button');
    heroButtons[0].addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    
    heroButtons[1].addEventListener('click', () => {
        document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
    });
}

// ????????
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddToCartAnimation();
}

// ????????
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// ???????
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartDisplay();
        }
    }
}

// ???????
function updateCartDisplay() {
    // ?????????
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // ???????
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #86868b; padding: 40px;">??????</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image"></div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()}</div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // ????
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

// ??????????
function showAddToCartAnimation() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    cartIcon.style.color = '#007aff';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
        cartIcon.style.color = '';
    }, 300);
}

// ????
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// ???????
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
    }
});

// ????????
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.product-card')) {
        e.target.closest('.product-card').style.transform = 'translateY(-10px)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.product-card')) {
        e.target.closest('.product-card').style.transform = 'translateY(0)';
    }
});

// ?????
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-checkout')) {
        if (cart.length === 0) {
            alert('??????!');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`??????!\n???:${total.toLocaleString()}\n\n????????,??????????`);
        
        // ?????
        cart = [];
        updateCartDisplay();
        cartSidebar.classList.remove('open');
    }
});

// ????(????)
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    // ??????????
    productsGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image-container">
                <div class="product-image-placeholder"></div>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price.toLocaleString()}</div>
            <ul class="product-features">
                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <button class="btn-primary add-to-cart" data-product-id="${product.id}">
                ?????
            </button>
        `;
        
        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart')) {
                window.location.href = `product-detail.html?id=${product.id}`;
            }
        });
        
        productsGrid.appendChild(productCard);
    });
}

// ????????????
window.products = products;
window.cart = cart;
