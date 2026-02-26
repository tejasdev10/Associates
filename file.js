// Configuration - Replace with your Amazon Associates tag
const AMAZON_TAG = 'YOUR-ASSOCIATE-TAG-20';
const AMAZON_BASE_URL = 'https://www.amazon.com/dp/';

// Sample product data (In production, this would come from an API or database)
const products = [
    {
        id: 'B08N5WRWNW',
        title: 'Echo Dot (4th Gen) Smart Speaker with Alexa',
        category: 'electronics',
        price: 49.99,
        rating: 4.7,
        reviews: 523651,
        image: 'https://m.media-amazon.com/images/I/714Rq4k05UL._AC_SL1000_.jpg',
        prime: true,
        description: 'Our most popular smart speaker with a fabric design...'
    },
    {
        id: 'B07FZ8S74R',
        title: 'Kindle Paperwhite – Now Waterproof',
        category: 'electronics',
        price: 139.99,
        rating: 4.4,
        reviews: 87234,
        image: 'https://m.media-amazon.com/images/I/61eAq6gg-XL._AC_SL1000_.jpg',
        prime: true,
        description: 'The thinnest, lightest Kindle Paperwhite yet...'
    },
    {
        id: 'B073JYC4XM',
        title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker',
        category: 'home',
        price: 89.99,
        rating: 4.5,
        reviews: 145632,
        image: 'https://m.media-amazon.com/images/I/71V1LrY1MSL._AC_SL1500_.jpg',
        prime: true,
        description: '7-in-1 functionality: Pressure cook, slow cook...'
    },
    {
        id: 'B07PXGQC1Q',
        title: 'Fitness Tracker with Heart Rate Monitor',
        category: 'sports',
        price: 29.99,
        rating: 4.1,
        reviews: 23456,
        image: 'https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_SL1500_.jpg',
        prime: true,
        description: 'All-day activity tracking: Steps, distance, calories...'
    },
    {
        id: 'B07VJYZF6Q',
        title: 'Wireless Bluetooth Headphones',
        category: 'electronics',
        price: 59.99,
        rating: 4.3,
        reviews: 45678,
        image: 'https://m.media-amazon.com/images/I/61+WYAjltpL._AC_SL1500_.jpg',
        prime: true,
        description: 'Active noise cancellation for immersive sound...'
    },
    {
        id: 'B07V1YQ9QL',
        title: 'Yoga Mat with Alignment Lines',
        category: 'sports',
        price: 24.99,
        rating: 4.6,
        reviews: 12345,
        image: 'https://m.media-amazon.com/images/I/81vrvpZ2yPL._AC_SL1500_.jpg',
        prime: true,
        description: 'Premium quality TPE material, eco-friendly...'
    }
];

let displayedProducts = [];
let currentCategory = 'all';
let currentSort = 'featured';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    loadProducts();
    initializeSearch();
    initializeCategories();
    initializeSort();
    initializeModal();
    initializeNewsletter();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

// Load and display products
function loadProducts(category = 'all', sort = 'featured') {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';
    
    let filteredProducts = category === 'all' 
        ? [...products] 
        : products.filter(p => p.category === category);
    
    // Sort products
    switch(sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    displayedProducts = filteredProducts.slice(0, 6);
    displayProducts();
}

function displayProducts() {
    const productGrid = document.getElementById('productGrid');
    
    displayedProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <div class="product-title">${product.title}</div>
            <div class="product-rating">
                ${getStarRating(product.rating)} 
                <span>(${product.reviews.toLocaleString()})</span>
            </div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            ${product.prime ? '<div class="product-prime">Prime</div>' : ''}
            <button class="buy-button" onclick="openAmazonLink('${product.id}')">
                View on Amazon
            </button>
        </div>
    `;
    
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('buy-button')) {
            showProductModal(product);
        }
    });
    
    return card;
}

function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Open Amazon affiliate link
function openAmazonLink(productId) {
    const affiliateUrl = `${AMAZON_BASE_URL}${productId}?tag=${AMAZON_TAG}`;
    window.open(affiliateUrl, '_blank');
}

// Search functionality
function initializeSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) {
        loadProducts();
        return;
    }
    
    const searchResults = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';
    
    if (searchResults.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; width: 100%;">No products found.</p>';
    } else {
        searchResults.forEach(product => {
            productGrid.appendChild(createProductCard(product));
        });
    }
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Category filtering
function initializeCategories() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            currentCategory = category;
            loadProducts(category, currentSort);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Sort functionality
function initializeSort() {
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        loadProducts(currentCategory, currentSort);
    });
}

// Load more products
document.getElementById('loadMoreBtn').addEventListener('click', () => {
    const remainingProducts = products.filter(p => 
        !displayedProducts.includes(p) &&
        (currentCategory === 'all' || p.category === currentCategory)
    );
    
    if (remainingProducts.length > 0) {
        const newProducts = remainingProducts.slice(0, 3);
        displayedProducts = [...displayedProducts, ...newProducts];
        
        const productGrid = document.getElementById('productGrid');
        newProducts.forEach(product => {
            productGrid.appendChild(createProductCard(product));
        });
        
        if (remainingProducts.length <= 3) {
            document.getElementById('loadMoreBtn').style.display = 'none';
        }
    }
});

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementsByClassName('close')[0];
    
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };
    
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
}

function showProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <img src="${product.image}" alt="${product.title}" style="width: 100%; border-radius: 10px;">
            </div>
            <div>
                <h2>${product.title}</h2>
                <div style="margin: 20px 0;">
                    ${getStarRating(product.rating)} 
                    <span>${product.rating} out of 5 (${product.reviews.toLocaleString()} reviews)</span>
                </div>
                <div style="font-size: 2rem; color: var(--secondary); font-weight: bold; margin: 20px 0;">
                    $${product.price.toFixed(2)}
                </div>
                ${product.prime ? '<div class="product-prime">Prime Eligible</div>' : ''}
                <p style="margin: 20px 0; line-height: 1.8;">${product.description}</p>
                <button class="buy-button" onclick="openAmazonLink('${product.id}')" style="padding: 15px 40px; font-size: 1.2rem;">
                    Shop Now on Amazon
                </button>
                <p style="margin-top: 20px; font-size: 0.9rem; color: #666;">
                    As an Amazon Associate, we earn from qualifying purchases.
                </p>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Newsletter functionality
function initializeNewsletter() {
    const form = document.querySelector('.newsletter-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with email: ${email}`);
        form.reset();
    });
}

// Smooth scroll for hero button
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}
