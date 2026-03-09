// =========================================
// CART FUNCTIONALITY - FIXED
// =========================================
// Initialize cart FIRST (before any functions use it)
let cart = JSON.parse(localStorage.getItem('cart')) || [];
// =========================================
// PRODUCT DATA - 20 DUMMY PRODUCTS
// =========================================
const products = [
    {
        id: 1,
        name: 'Air Jordan 1 Retro High',
        price: 180,
        category: 'Basketball',
        description: 'The original that started it all. Premium leather construction with iconic colorways.',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 2,
        name: 'Nike Air Max 90',
        price: 130,
        category: 'Running',
        description: 'Classic running shoe with visible Air cushioning and durable leather upper.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 3,
        name: 'Adidas Ultraboost 22',
        price: 190,
        category: 'Running',
        description: 'Energy-returning Boost midsole for incredible comfort on every run.',
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 4,
        name: 'Puma Suede Classic',
        price: 75,
        category: 'Casual',
        description: 'Timeless suede sneaker with iconic formstrip and comfortable fit.',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10']
    },
    {
        id: 5,
        name: 'Converse Chuck Taylor All Star',
        price: 65,
        category: 'Casual',
        description: 'The original basketball shoe turned streetwear icon. Canvas upper with rubber toe cap.',
        image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=500&q=80',
        sizes: ['5', '6', '7', '8', '9', '10', '11']
    },
    {
        id: 6,
        name: 'Reebok Classic Leather',
        price: 85,
        category: 'Casual',
        description: 'Retro style with modern comfort. Premium leather upper and soft lining.',
        image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11']
    },
    {
        id: 7,
        name: 'New Balance 574 Core',
        price: 90,
        category: 'Running',
        description: 'Durable suede and mesh upper with ENCAP midsole technology.',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11', '12']
    },
    {
        id: 8,
        name: 'Vans Old Skool',
        price: 70,
        category: 'Skate',
        description: 'Classic skate shoe with signature side stripe and durable canvas upper.',
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10']
    },
    {
        id: 9,
        name: 'Nike Dunk Low',
        price: 110,
        category: 'Casual',
        description: 'Skateboarding heritage meets modern style. Premium leather construction.',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 10,
        name: 'Adidas Stan Smith',
        price: 100,
        category: 'Casual',
        description: 'Clean, minimalist design with perforated 3-Stripes and leather upper.',
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 11,
        name: 'Nike Air Force 1',
        price: 110,
        category: 'Casual',
        description: 'The sneaker that changed the game. Iconic style with Air-Sole unit.',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 12,
        name: 'Puma RS-X',
        price: 110,
        category: 'Casual',
        description: 'Retro-futuristic design with chunky silhouette and bold colorways.',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11']
    },
    {
        id: 13,
        name: 'Nike Blazer Mid',
        price: 105,
        category: 'Casual',
        description: 'Vintage basketball style with modern comfort. Suede and leather upper.',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 14,
        name: 'Adidas Superstar',
        price: 90,
        category: 'Casual',
        description: 'Shell toe design with leather upper. A true streetwear classic.',
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 15,
        name: 'New Balance 990v5',
        price: 185,
        category: 'Running',
        description: 'Made in USA with premium suede and mesh. Legendary comfort.',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 16,
        name: 'Vans Sk8-Hi',
        price: 75,
        category: 'Skate',
        description: 'High-top skate shoe with padded collar and durable canvas upper.',
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10']
    },
    {
        id: 17,
        name: 'Nike Air Max 270',
        price: 150,
        category: 'Running',
        description: 'Max Air unit in the heel for all-day comfort and style.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 18,
        name: 'Converse One Star',
        price: 70,
        category: 'Casual',
        description: 'Classic basketball silhouette with suede upper and star logo.',
        image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 19,
        name: 'Reebok Club C 85',
        price: 80,
        category: 'Casual',
        description: 'Tennis-inspired design with clean leather upper and vintage appeal.',
        image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11']
    },
    {
        id: 20,
        name: 'Nike Air Max Plus',
        price: 170,
        category: 'Running',
        description: 'Tuned Air technology with wavy design and premium materials.',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 21,
        name: 'Adidas Stan Smith',
        price: 100,
        category: 'Casual',
        description: 'Clean, minimalist design with perforated 3-Stripes and leather upper.',
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 22,
        name: 'Nike Air Force 1',
        price: 110,
        category: 'Casual',
        description: 'The sneaker that changed the game. Iconic style with Air-Sole unit.',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 23,
        name: 'Puma RS-X',
        price: 110,
        category: 'Casual',
        description: 'Retro-futuristic design with chunky silhouette and bold colorways.',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11']
    },
    {
        id: 24,
        name: 'Nike Blazer Mid',
        price: 105,
        category: 'Casual',
        description: 'Vintage basketball style with modern comfort. Suede and leather upper.',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 25,
        name: 'Adidas Superstar',
        price: 90,
        category: 'Casual',
        description: 'Shell toe design with leather upper. A true streetwear classic.',
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 26,
        name: 'New Balance 990v5',
        price: 185,
        category: 'Running',
        description: 'Made in USA with premium suede and mesh. Legendary comfort.',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 27,
        name: 'Vans Sk8-Hi',
        price: 75,
        category: 'Skate',
        description: 'High-top skate shoe with padded collar and durable canvas upper.',
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10']
    },
    {
        id: 28,
        name: 'Nike Air Max 270',
        price: 150,
        category: 'Running',
        description: 'Max Air unit in the heel for all-day comfort and style.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    },
    {
        id: 29,
        name: 'Converse One Star',
        price: 70,
        category: 'Casual',
        description: 'Classic basketball silhouette with suede upper and star logo.',
        image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=500&q=80',
        sizes: ['6', '7', '8', '9', '10', '11']
    },
    {
        id: 30,
        name: 'Reebok Club C 85',
        price: 80,
        category: 'Casual',
        description: 'Tennis-inspired design with clean leather upper and vintage appeal.',
        image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11']
    },
    {
        id: 31,
        name: 'Nike Air Max Plus',
        price: 170,
        category: 'Running',
        description: 'Tuned Air technology with wavy design and premium materials.',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80',
        sizes: ['7', '8', '9', '10', '11', '12']
    }
];

// =========================================
// HERO CAROUSEL FUNCTIONALITY
// =========================================
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;
let slideInterval;

// Initialize carousel
document.addEventListener('DOMContentLoaded', () => {
    startAutoSlide();
});

// Change slide manually
function changeSlide(direction) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    resetAutoSlide();
}

// Go to specific slide
function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    resetAutoSlide();
}

// Auto slide every 5 seconds
function startAutoSlide() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// Reset auto slide timer
function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Pause on hover
document.getElementById('hero').addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

document.getElementById('hero').addEventListener('mouseleave', () => {
    startAutoSlide();
});
// =========================================
// PRODUCT MANAGEMENT
// =========================================
function loadProducts(filteredProducts = products) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productList.innerHTML = '<p class="empty-msg">No products found matching your criteria.</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onclick="openModal(${product.id})">
            <div class="product-details">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button onclick="addToCart(${product.id})" class="btn btn-primary">Add to Cart</button>
            </div>
        `;
        productList.appendChild(productDiv);
    });
}

// Initialize: Load all products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts(); // Load all products first
    loadOffers();
    updateCart();
});

// Search and filter
document.getElementById('search').addEventListener('input', filterProducts);
document.getElementById('price-filter').addEventListener('change', filterProducts);

function filterProducts() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const priceFilter = document.getElementById('price-filter').value;
    
    let filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
    
    if (priceFilter === 'under100') filtered = filtered.filter(p => p.price < 100);
    else if (priceFilter === '100-150') filtered = filtered.filter(p => p.price >= 100 && p.price <= 150);
    else if (priceFilter === 'over150') filtered = filtered.filter(p => p.price > 150);
    
    loadProducts(filtered);
}
function resetFilters() {
    document.getElementById('search').value = '';
    document.getElementById('price-filter').value = 'all';
    loadProducts(); // Reload all products
}

// Modal for product details
function openModal(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById('modal');
    const modalDetails = document.getElementById('modal-details');
    modalDetails.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width:100%; height:200px; object-fit:cover;">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>Price: $${product.price}</p>
        <p>Sizes: ${product.sizes.join(', ')}</p>
        <button onclick="addToCart(${product.id}); closeModal()">Add to Cart</button>
    `;
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

document.querySelector('.close').addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) closeModal();
});

// =========================================
// CART FUNCTIONALITY
// =========================================

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadOffers();
    updateCart();
});

// Add to Cart - GLOBAL FUNCTION
function addToCart(id) {
    alert(id);
    const product = products.find(p => p.id === id);
    
    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        showToast(`Added ${product.name} to cart!`);
    } else {
        console.error('Product not found:', id);
        alert('Product not found!');
    }
}

// Update Cart Display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems || !cartCount || !cartTotal) {
        console.error('Cart elements not found');
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-msg">Your cart is currently empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <span class="cart-item-name">${item.name}</span>
                            <span class="cart-item-price">$${item.price}</span>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
        });
    }
    
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);
}

// Remove from Cart
function removeFromCart(index) {
    if (confirm('Remove this item from cart?')) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        showToast('Item removed from cart');
    }
}

// Clear All Cart
document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        showToast('Cart cleared');
    }
});

// Checkout Button
document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
    } else {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const items = cart.map(item => `${item.name} - $${item.price}`).join('\n');
        alert(`Checkout Summary:\n\n${items}\n\nTotal: $${total.toFixed(2)}\n\n(Integrate with payment gateway for real checkout)`);
    }
});

// =========================================
// TOAST NOTIFICATION
// =========================================
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}


// Contact form demo
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! (This is a demo - no email sent.)');
    document.getElementById('contact-form').reset();
});

// Checkout demo
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert(`Checkout summary:\n${cart.map(item => `${item.name} - $${item.price}`).join('\n')}\nTotal: $${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}\n(Integrate with Stripe for real payments.)`);
    }
});

// Initialize
loadProducts();
updateCart();