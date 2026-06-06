// ==========================================
// 1. DATA APP STATE & PRODUCT DATA
// ==========================================
const store = {
    products: [
        { id: "p1", name: "Studio Wireless Headphones", price: 199.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", desc: "Active noise cancellation with 40-hour battery life." },
        { id: "p2", name: "Premium Smartwatch Series X", price: 349.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", desc: "Always-on Retina display with advanced fitness metrics." },
        { id: "p3", name: "Mechanical Gaming Keyboard", price: 129.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500", desc: "Tactile brown switches with customizable RGB lighting." },
        { id: "p4", name: "Ergonomic Wireless Mouse", price: 79.99, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500", desc: "Hyper-fast scrolling with custom programmable macros." }
    ],
    cart: JSON.parse(localStorage.getItem('pro_store_cart')) || []
};

// ==========================================
// 2. DOM ELEMENT SELECTORS
// ==========================================
const DOM = {
    productsGrid: document.getElementById('products-grid'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartToggleNav: document.getElementById('cart-toggle-nav'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartCountBadge: document.getElementById('cart-count-badge'),
    cartTotalItems: document.getElementById('cart-total-items'),
    subtotalAmount: document.getElementById('subtotal-amount'),
    totalAmount: document.getElementById('total-amount'),
    checkoutBtn: document.getElementById('checkout-btn')
};

// ==========================================
// 3. CORE LOGIC & MUTATIONS
// ==========================================

function initApp() {
    renderProducts();
    renderCart();
    setupEventListeners();
}

function saveCartToLocalStorage() {
    localStorage.setItem('pro_store_cart', JSON.stringify(store.cart));
}

// Render product catalog cards
function renderProducts() {
    DOM.productsGrid.innerHTML = store.products.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-action" onclick="actions.addItem('${product.id}')">
                        <i class="fa-solid fa-plus"></i> Add to Bag
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render current items in the cart sidebar drawer
function renderCart() {
    if (store.cart.length === 0) {
        DOM.cartItemsContainer.innerHTML = `
            <div class="empty-cart-view">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Your shopping bag is completely empty.</p>
            </div>
        `;
        updateCartTotals(0, 0);
        return;
    }

    let totalItemsCount = 0;
    let computedSubtotal = 0;

    DOM.cartItemsContainer.innerHTML = store.cart.map(cartItem => {
        const product = store.products.find(p => p.id === cartItem.id);
        const itemTotal = product.price * cartItem.quantity;
        
        totalItemsCount += cartItem.quantity;
        computedSubtotal += itemTotal;

        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-details">
                    <h4>${product.name}</h4>
                    <span class="cart-item-unit-price">$${product.price.toFixed(2)}</span>
                    <div class="quantity-controller">
                        <button onclick="actions.updateQty('${product.id}', -1)" aria-label="Decrease quantity">-</button>
                        <span>${cartItem.quantity}</span>
                        <button onclick="actions.updateQty('${product.id}', 1)" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-item-right">
                    <button class="remove-item-btn" onclick="actions.removeItem('${product.id}')" aria-label="Remove item">&times;</button>
                    <span class="cart-item-total-price">$${itemTotal.toFixed(2)}</span>
                </div>
            </div>
        `;
    }).join('');

    updateCartTotals(totalItemsCount, computedSubtotal);
}

function updateCartTotals(count, totalAmount) {
    DOM.cartCountBadge.innerText = count;
    DOM.cartTotalItems.innerText = count;
    DOM.subtotalAmount.innerText = `$${totalAmount.toFixed(2)}`;
    DOM.totalAmount.innerText = `$${totalAmount.toFixed(2)}`;
}

// Global action handlers scoped to prevent namespace collisions
window.actions = {
    addItem(productId) {
        const existingItem = store.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            store.cart.push({ id: productId, quantity: 1 });
        }
        saveCartToLocalStorage();
        renderCart();
        toggleCartDrawer(true); // Auto-open cart sidebar when item is added
    },
    updateQty(productId, change) {
        const item = store.cart.find(item => item.id === productId);
        if (!item) return;
        
        item.quantity += change;
        if (item.quantity <= 0) {
            this.removeItem(productId);
            return;
        }
        saveCartToLocalStorage();
        renderCart();
    },
    removeItem(productId) {
        store.cart = store.cart.filter(item => item.id !== productId);
        saveCartToLocalStorage();
        renderCart();
    }
};

// ==========================================
// 4. INTERACTION & DRAWER ANIMATIONS
// ==========================================
function toggleCartDrawer(open) {
    if (open) {
        DOM.cartDrawer.classList.add('active');
        DOM.cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background content scrolling
    } else {
        DOM.cartDrawer.classList.remove('active');
        DOM.cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function setupEventListeners() {
    DOM.cartToggleNav.addEventListener('click', () => toggleCartDrawer(true));
    DOM.closeCartBtn.addEventListener('click', () => toggleCartDrawer(false));
    DOM.cartOverlay.addEventListener('click', () => toggleCartDrawer(false));
    
    DOM.checkoutBtn.addEventListener('click', () => {
        if (store.cart.length === 0) return alert('Your cart is empty!');
        alert('📦 System Simulation: Connecting to secure Stripe/PayPal payment gateway gateways...');
        store.cart = [];
        saveCartToLocalStorage();
        renderCart();
        toggleCartDrawer(false);
    });
}

// Launch application on DOM load
document.addEventListener('DOMContentLoaded', initApp);