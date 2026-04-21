/* ===========================
   PRODUCT DATA
   =========================== */
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 8999,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23667eea" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E🎧%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EWireless%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EHeadphones%3C/text%3E%3C/svg%3E',
        description: 'Premium wireless headphones with noise cancellation',
        rating: 4.5
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 24999,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23764ba2" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E⌚%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3ESmart%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EWatch%3C/text%3E%3C/svg%3E',
        description: 'Feature-rich smartwatch with fitness tracking',
        rating: 4.8
    },
    {
        id: 3,
        name: 'Portable Speaker',
        price: 6999,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23667eea" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E🔊%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EPortable%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3ESpeaker%3C/text%3E%3C/svg%3E',
        description: 'Compact speaker with exceptional sound quality',
        rating: 4.3
    },
    {
        id: 4,
        name: 'USB-C Cable',
        price: 899,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23764ba2" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E🔌%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EUSB-C%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3ECable%3C/text%3E%3C/svg%3E',
        description: 'Fast charging USB-C cable with durable design',
        rating: 4.6
    },
    {
        id: 5,
        name: 'Phone Stand',
        price: 1499,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23667eea" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E📱%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EPhone%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EStand%3C/text%3E%3C/svg%3E',
        description: 'Adjustable phone stand for all devices',
        rating: 4.4
    },
    {
        id: 6,
        name: 'Screen Protector',
        price: 1299,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23764ba2" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E🛡️%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EScreen%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EProtector%3C/text%3E%3C/svg%3E',
        description: 'Tempered glass screen protector with easy installation',
        rating: 4.7
    },
    {
        id: 7,
        name: 'Webcam HD',
        price: 12999,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23667eea" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E📹%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EWebcam%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EHD%3C/text%3E%3C/svg%3E',
        description: '1080p HD webcam for video calls and streaming',
        rating: 4.5
    },
    {
        id: 8,
        name: 'Wireless Mouse',
        price: 5999,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"%3E%3Crect fill="%23764ba2" width="300" height="250"/%3E%3Ctext x="50%25" y="40%25" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E🖱️%3C/text%3E%3Ctext x="50%25" y="70%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EWireless%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="24" fill="white" text-anchor="middle" font-family="Arial"%3EMouse%3C/text%3E%3C/svg%3E',
        description: 'Ergonomic wireless mouse with precision tracking',
        rating: 4.6
    }
];

/* ===========================
   CART MANAGEMENT
   =========================== */
let cart = [];

// Load cart from localStorage on page load
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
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

    saveCart();
    updateCartUI();
    showToast(`${product.name} added to cart!`, 'success');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart', 'success');
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartUI();
    }
}

// Calculate cart totals
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    return {
        subtotal: Math.round(subtotal),
        tax: Math.round(tax),
        total: Math.round(total)
    };
}

// Update cart UI
function updateCartUI() {
    updateCartCount();
    updateCartModal();
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

// Update cart modal contents
function updateCartModal() {
    const cartItemsDiv = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} each</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div style="font-weight: 600; color: #667eea; min-width: 80px; text-align: right;">
                    ₹${item.price * item.quantity}
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update totals
    const totals = calculateTotals();
    document.getElementById('subtotal').textContent = `₹${totals.subtotal}`;
    document.getElementById('tax').textContent = `₹${totals.tax}`;
    document.getElementById('total').textContent = `₹${totals.total}`;
}

/* ===========================
   PRODUCTS DISPLAY
   =========================== */
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} ${product.rating}</div>
                <div class="product-price">₹${product.price}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

/* ===========================
   MODAL MANAGEMENT
   =========================== */
function openCartModal() {
    document.getElementById('cart-modal').style.display = 'block';
}

function closeCartModal() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Close modal when clicking on close button
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.onclick = closeCartModal;
    }

    // Close modal when clicking outside of it
    window.onclick = function(event) {
        const modal = document.getElementById('cart-modal');
        if (event.target === modal) {
            closeCartModal();
        }
    };

    // Cart link click handler
    const cartLink = document.getElementById('cart-link');
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            openCartModal();
        });
    }

    // Checkout button handler
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                const totals = calculateTotals();
                showToast(`Order placed! Total: ₹${totals.total}`, 'success');
                cart = [];
                saveCart();
                closeCartModal();
                updateCartUI();
            }
        });
    }
});

/* ===========================
   TOAST NOTIFICATION
   =========================== */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(function() {
        toast.classList.remove('show');
    }, 3000);
}

/* ===========================
   INITIALIZATION
   =========================== */
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    loadCart();
});
