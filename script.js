// ================= PRODUCT DATABASE =================

const products = [
    { id: 1,  name: "Smartphone",        price: 25000, oldPrice: 29999, category: "Electronics", badge: "Hot",  rating: 4.5, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",                                                                                           desc: "8GB RAM | 128GB Storage | 64MP Camera | 5000mAh Battery" },
    { id: 2,  name: "Laptop",            price: 65000, oldPrice: 72000, category: "Electronics", badge: "Sale", rating: 4.8, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",                                                                                    desc: "Intel i7 | 16GB RAM | 512GB SSD | 15.6 Inch Display" },
    { id: 3,  name: "Smart Watch",       price: 3500,  oldPrice: 4200,  category: "Electronics", badge: "New",  rating: 4.2, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",                                                                                          desc: "Fitness Tracker | Waterproof | Heart Rate Monitor | 7 Days Battery" },
    { id: 4,  name: "Bluetooth Speaker", price: 1999,  oldPrice: 2499,  category: "Electronics", badge: "",     rating: 4.3, image: "https://plus.unsplash.com/premium_photo-1764691286400-903e2a5b7ea4?fm=jpg",                                                                             desc: "Portable Speaker | Deep Bass | 12 Hours Playtime | Bluetooth 5.0" },
    { id: 5,  name: "Wireless Headphones",price: 4500, oldPrice: 5999,  category: "Electronics", badge: "Sale", rating: 4.6, image: "https://cdn.thewirecutter.com/wp-content/media/2023/07/bluetoothheadphones-2048px-0880.jpg?auto=webp&quality=75&width=1024",                           desc: "Noise Cancellation | 20 Hour Battery | Premium Sound Quality" },
    { id: 6,  name: "Tablet",            price: 18000, oldPrice: 21000, category: "Electronics", badge: "",     rating: 4.1, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",                                                                                       desc: "10.5 Inch Display | 4GB RAM | 64GB Storage | 8MP Camera" },
    { id: 7,  name: "Camera",            price: 42000, oldPrice: 48000, category: "Electronics", badge: "Hot",  rating: 4.7, image: "https://davidmolnar.com/wp-content/uploads/2020/05/DSLR-vs-Mirrorless_Blog.jpg",                                                                       desc: "24.2MP Sensor | 4K Video | Wi-Fi | Bluetooth | 3 Inch LCD" },
    { id: 8,  name: "Power Bank",        price: 999,   oldPrice: 1299,  category: "Electronics", badge: "New",  rating: 4.0, image: "https://i.ebayimg.com/images/g/POgAAOSwWldl8rNe/s-l1200.jpg",                                                                                          desc: "20000mAh | Fast Charging | Dual USB Output | Compact Design" },
    { id: 9,  name: "Monitor",           price: 12000, oldPrice: 14500, category: "Electronics", badge: "",     rating: 4.4, image: "https://cdn.thewirecutter.com/wp-content/media/2024/09/27inchmonitor-2048px-DSF4695.jpg?auto=webp&quality=75&width=1024",                              desc: "27 Inch | Full HD | IPS Panel | 75Hz Refresh Rate" },
    { id: 10, name: "Keyboard",          price: 1499,  oldPrice: 1899,  category: "Electronics", badge: "",     rating: 4.2, image: "https://cdn.pixabay.com/photo/2015/01/21/14/14/apple-606761_1280.jpg",                                                                                  desc: "Wireless | RGB Backlit | Ergonomic Design | Long Battery Life" },
    { id: 11, name: "T-Shirt",           price: 799,   oldPrice: 999,   category: "Fashion",     badge: "New",  rating: 4.0, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",                                                                                   desc: "100% Cotton | Regular Fit | Multiple Colors Available" },
    { id: 12, name: "Jeans",             price: 1499,  oldPrice: 1999,  category: "Fashion",     badge: "",     rating: 4.2, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",                                                                                          desc: "Slim Fit | Stretchable | Denim Material | Classic Wash" },
    { id: 13, name: "Jacket",            price: 2999,  oldPrice: 3999,  category: "Fashion",     badge: "Hot",  rating: 4.5, image: "https://www.themodestman.com/wp-content/uploads/2024/02/Brown-Leather-Business-Casual-Jacket.jpg",                                                     desc: "Genuine Leather | Winter Wear | Stylish Design" },
    { id: 14, name: "Sneakers",          price: 3499,  oldPrice: 4200,  category: "Fashion",     badge: "",     rating: 4.3, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",                                                                                          desc: "Lightweight Sports Shoes | Memory Foam Insole | Durable Sole" },
    { id: 15, name: "Handbag",           price: 1999,  oldPrice: 2499,  category: "Fashion",     badge: "New",  rating: 4.1, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",                                                                                          desc: "Leather Material | Multiple Compartments | Adjustable Strap" },
    { id: 16, name: "Sunglasses",        price: 999,   oldPrice: 1299,  category: "Fashion",     badge: "",     rating: 4.0, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",                                                                                          desc: "UV Protection | Polarized Lenses | Stylish Frame" },
    { id: 17, name: "Watch",             price: 2500,  oldPrice: 2999,  category: "Fashion",     badge: "",     rating: 4.4, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",                                                                                          desc: "Analog | Water Resistant | Stainless Steel Strap" },
    { id: 18, name: "Formal Shirt",      price: 1299,  oldPrice: 1599,  category: "Fashion",     badge: "",     rating: 4.1, image: "http://www.nimble-made.com/cdn/shop/articles/man-wearing-white-dress-shirt_a572944c-5b71-4f21-8e60-d944e620ece6.jpg?v=1744238894",                    desc: "100% Cotton | Slim Fit | Perfect for Office Wear" },
    { id: 19, name: "Kurti",             price: 899,   oldPrice: 1199,  category: "Fashion",     badge: "Sale", rating: 4.3, image: "https://kurtibloom.com/wp-content/uploads/2024/09/Party-Wear-Kurti-Set-With-Dupatta-1-1200x675.webp",                                                 desc: "Cotton Fabric | Embroidery Work | Free Size" },
    { id: 20, name: "Cap",               price: 499,   oldPrice: 699,   category: "Fashion",     badge: "New",  rating: 3.9, image: "https://m.media-amazon.com/images/I/61vF5cqv3vL._AC_UY1000_.jpg",                                                                                      desc: "Cotton | Adjustable | Unisex | Summer Essential" },
    { id: 21, name: "Refrigerator",      price: 30000, oldPrice: 35000, category: "Appliances",  badge: "Hot",  rating: 4.6, image: "https://www.lg.com/us/images/refrigerators/md07500142/gallery/medium01.jpg",                                                                           desc: "Double Door | 340L Capacity | 5 Star Rating | Frost Free" },
    { id: 22, name: "Washing Machine",   price: 25000, oldPrice: 29999, category: "Appliances",  badge: "",     rating: 4.5, image: "https://cdn.thewirecutter.com/wp-content/media/2022/05/washing-machine-2048px-8670.jpg?auto=webp&quality=75&crop=4:3,smart&width=1024",               desc: "Front Load | 7kg Capacity | Inverter Motor | Auto Balance" },
    { id: 23, name: "Microwave",         price: 9000,  oldPrice: 11000, category: "Appliances",  badge: "Sale", rating: 4.2, image: "https://cdn.thewirecutter.com/wp-content/media/2024/08/microwaves-2048px-2-1.jpg?auto=webp&quality=75&width=1024",                                    desc: "Solo Microwave | 20L Capacity | Multiple Cooking Modes" },
    { id: 24, name: "Air Conditioner",   price: 40000, oldPrice: 46000, category: "Appliances",  badge: "Hot",  rating: 4.7, image: "https://www.energy.gov/sites/default/files/2021-10/ductless-air-conditioner.jpg",                                                                      desc: "Split AC | 1.5 Ton | 5 Star Rating | Inverter Technology" },
    { id: 25, name: "Mixer Grinder",     price: 3500,  oldPrice: 4200,  category: "Appliances",  badge: "New",  rating: 4.1, image: "https://m.media-amazon.com/images/I/516JQXOYj2L.jpg",                                                                                                  desc: "3 Jars | 750W Motor | Stainless Steel Blades" },
    { id: 26, name: "Iron Box",          price: 1200,  oldPrice: 1499,  category: "Appliances",  badge: "",     rating: 4.0, image: "https://m.media-amazon.com/images/I/81CM3Dc3MjL._AC_UF894,1000_QL80_.jpg",                                                                             desc: "Steam Iron | 2200W | Non-Stick Soleplate | Auto Shutoff" },
    { id: 27, name: "Water Heater",      price: 6000,  oldPrice: 7500,  category: "Appliances",  badge: "",     rating: 4.3, image: "https://www.goldmedalindia.com/blog/wp-content/uploads/2024/12/Water-Heater-vs-Geyser-Understanding-the-Difference-and-Making-the-Right-Choice.jpg",  desc: "Geyser | 15L Capacity | Vertical Mount | ISI Certified" },
    { id: 28, name: "Vacuum Cleaner",    price: 8000,  oldPrice: 9500,  category: "Appliances",  badge: "Sale", rating: 4.4, image: "https://cdn.thewirecutter.com/wp-content/media/2025/02/BEST-CORDLESS-STICK-VACUUMS-2048px-9797-3x2-1.jpg?auto=webp&quality=75&crop=4:3,smart&width=1024", desc: "Cordless Stick Vacuum | 30min Runtime | HEPA Filter" },
    { id: 29, name: "Ceiling Fan",       price: 2500,  oldPrice: 3000,  category: "Appliances",  badge: "New",  rating: 4.2, image: "https://m.media-amazon.com/images/I/51P9YzgknDL._AC_UF1000,1000_QL80_.jpg",                                                                           desc: "1200mm Sweep | High Speed | Energy Efficient | LED Light" },
    { id: 30, name: "Induction Stove",   price: 3000,  oldPrice: 3700,  category: "Appliances",  badge: "",     rating: 4.1, image: "https://www.realsimple.com/thmb/8Rh-TflizO2DYDKDQ9SadSr0IbE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Induction-Cooktop-GettyImages-1550758299-662f98618b154c4cb2e0d2dd73ad5872.jpg", desc: "Induction Cooktop | 2000W | Multiple Safety Features | Portable" },
];

// ================= UTILITIES =================

function getProductById(id) { return products.find(p => p.id === id); }

function starsHTML(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let s = '';
    for (let i = 0; i < full; i++) s += '★';
    if (half) s += '☆';
    return s;
}

// FIX: renamed from 'discount' to 'calcDiscount' to avoid name clash with
// the 'discount' variable used in proceedToPayment()
function calcDiscount(price, old) {
    if (!old || old <= price) return '';
    return Math.round((old - price) / old * 100) + '% off';
}

// ================= TOAST =================

function showToast(msg, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span style="font-weight:700;font-size:1rem">${icons[type] || '✓'}</span> ${msg}`;
    container.appendChild(t);
    setTimeout(() => t.remove(), 3200);
}

// ================= WISHLIST =================

function getWishlist() { return JSON.parse(localStorage.getItem('wishlist')) || []; }

function toggleWishlist(id) {
    let wl = getWishlist();
    const idx = wl.indexOf(id);
    if (idx > -1) {
        wl.splice(idx, 1);
        showToast('Removed from wishlist', 'info');
    } else {
        wl.push(id);
        showToast('Added to wishlist ♥', 'success');
    }
    localStorage.setItem('wishlist', JSON.stringify(wl));
    document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
        btn.classList.toggle('active', wl.includes(id));
        btn.title = wl.includes(id) ? 'Remove from wishlist' : 'Add to wishlist';
    });
}

function isWishlisted(id) { return getWishlist().includes(id); }

// ================= CART =================

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = getProductById(id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
        showToast(`${product.name} quantity updated 🛒`);
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} added to cart 🛒`);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const name = cart[index]?.name || 'Item';
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    showToast(`${name} removed`, 'info');
    displayCart();
}

function changeQty(index, delta) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart[index]) return;
    cart[index].quantity = Math.max(1, cart[index].quantity + delta);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    // FIX: targets .cart-count class (works for both nav badge and cart page)
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

// ================= DISPLAY CART =================

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p style="color:var(--muted);margin:10px 0 24px;font-size:0.88rem">Looks like you haven't added anything yet</p>
                <a href="products.html" class="btn">Browse Products →</a>
            </div>`;
        const sumEl = document.getElementById('order-summary-content');
        if (sumEl) sumEl.innerHTML = '';
        updateCartCount();
        return;
    }

    let subtotal = 0;
    container.innerHTML = cart.map((item, i) => {
        subtotal += item.price * item.quantity;
        return `
        <div class="cart-item" id="cart-item-${i}">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <p style="font-size:0.7rem;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px">${item.category || ''}</p>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
                    <span class="qty-num">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${i},1)">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
                <div style="font-size:0.75rem;color:var(--muted)">₹${item.price.toLocaleString()} each</div>
                <button class="remove-btn" onclick="removeItem(${i})">✕ Remove</button>
            </div>
        </div>`;
    }).join('');

    const shipping = subtotal > 500 ? 0 : 99;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    const sumEl = document.getElementById('order-summary-content');
    if (sumEl) {
        sumEl.innerHTML = `
            <div class="summary-row"><span>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items)</span><span>₹${subtotal.toLocaleString()}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#3a9e6e">FREE</span>' : '₹' + shipping}</span></div>
            <div class="summary-row"><span>GST (18%)</span><span>₹${tax.toLocaleString()}</span></div>
            <div class="summary-row total"><span>Total</span><span>₹${total.toLocaleString()}</span></div>
            <div class="coupon-input">
                <input type="text" placeholder="Coupon code" id="coupon-input">
                <button class="btn btn-sm btn-ghost" onclick="applyCoupon()">Apply</button>
            </div>
            <button class="btn" style="width:100%;justify-content:center;margin-top:8px" onclick="proceedToPayment()">Proceed to Payment →</button>
            <p style="text-align:center;font-size:0.75rem;color:var(--muted);margin-top:12px">🔒 Secure checkout · Free returns</p>`;
    }

    updateCartCount();
}

function applyCoupon() {
    const code = document.getElementById('coupon-input')?.value.trim().toUpperCase();
    if (code === 'SAVE10') {
        showToast('10% discount applied! 🎉');
        localStorage.setItem('couponDiscount', '10');
    } else if (code === 'FIRST50') {
        showToast('₹50 off applied! 🎉');
        localStorage.setItem('couponDiscount', '50');
    } else {
        showToast('Invalid coupon code', 'error');
    }
}

function proceedToPayment() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 99;

    // FIX: renamed local var from 'discount' to 'couponCode' to avoid clash with calcDiscount()
    const couponCode = localStorage.getItem('couponDiscount') || '0';
    let discountAmt = 0;
    if (couponCode === '10') discountAmt = Math.round(subtotal * 0.1);
    else if (couponCode === '50') discountAmt = 50;

    const tax = Math.round((subtotal - discountAmt) * 0.18);
    const total = subtotal + shipping - discountAmt + tax;

    localStorage.setItem('paymentTotal',    total);
    localStorage.setItem('paymentSubtotal', subtotal);
    localStorage.setItem('paymentShipping', shipping);
    localStorage.setItem('paymentTax',      tax);
    localStorage.setItem('paymentDiscount', discountAmt);

    window.location.href = 'payment.html';
}

// ================= PRODUCT CARDS =================

function createCard(product) {
    const wl = isWishlisted(product.id);
    // FIX: use renamed calcDiscount() function
    const disc = calcDiscount(product.price, product.oldPrice);
    const badgeClass = product.badge === 'New' ? 'badge new' : 'badge';
    return `
    <div class="card fade-up" onclick="viewDetails(${product.id})" style="cursor:pointer">
        <div class="card-img-wrapper">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ''}
            <button class="wishlist-btn ${wl ? 'active' : ''}" data-id="${product.id}"
                onclick="event.stopPropagation();toggleWishlist(${product.id})" title="${wl ? 'Remove from wishlist' : 'Add to wishlist'}">
                ${wl ? '♥' : '♡'}
            </button>
            <div class="card-overlay">
                <button class="overlay-btn" onclick="event.stopPropagation();addToCart(${product.id})" title="Add to Cart">🛒</button>
                <button class="overlay-btn" onclick="event.stopPropagation();viewDetails(${product.id})" title="View Details">👁</button>
            </div>
        </div>
        <div class="card-body">
            <div class="card-meta">
                <span class="card-category">${product.category}</span>
                <span class="stars" title="${product.rating} stars">${starsHTML(product.rating)}</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <div class="card-footer">
                <div>
                    <span class="price">₹${product.price.toLocaleString()}</span>
                    ${product.oldPrice ? `<span class="price-old">₹${product.oldPrice.toLocaleString()}</span>` : ''}
                    ${disc ? `<span style="font-size:0.7rem;color:#3a9e6e;font-weight:600;margin-left:4px">${disc}</span>` : ''}
                </div>
                <button class="btn btn-sm" onclick="event.stopPropagation();addToCart(${product.id})">+ Cart</button>
            </div>
        </div>
    </div>`;
}

// ================= DISPLAY PRODUCTS =================

function displayProducts(list, containerId) {
    // FIX: default to full products array if no list passed
    if (!list) list = products;
    const container = document.getElementById(containerId || 'productContainer');
    if (!container) return;
    if (list.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <div class="empty-icon">🔍</div>
                <h3>No products found</h3>
            </div>`;
        return;
    }
    container.innerHTML = list.map(createCard).join('');
    observeFadeUp();
}

// ================= SEARCH =================

function searchProduct() {
    const q = document.getElementById('search')?.value.toLowerCase() || '';
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );
    displayProducts(filtered);
    const info = document.getElementById('search-info');
    if (info) info.textContent = q ? `${filtered.length} results for "${q}"` : '';
}

// ================= SORT / FILTER =================

function filterCategory(cat) {
    document.querySelectorAll('.cat-pill').forEach(el => el.classList.toggle('active', el.dataset.cat === cat));
    // FIX: exact match — products use "Appliances" not "appliances"
    const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
    displayProducts(filtered);
}

function sortProducts(method) {
    let list = [...products];
    if (method === 'price-asc')  list.sort((a, b) => a.price - b.price);
    else if (method === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (method === 'rating') list.sort((a, b) => b.rating - a.rating);
    // FIX: removed 'discount' sort that clashed with function name;
    // kept only valid sort methods
    displayProducts(list);
}

// ================= VIEW DETAILS =================

function viewDetails(id) {
    window.location.href = `product.html?id=${id}`;
}

// ================= PRODUCT DETAIL PAGE =================

function displayProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = getProductById(id);

    if (!product) {
        document.querySelector('.container').innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">😕</div>
                <h3>Product Not Found</h3>
                <a href="index.html" class="btn" style="margin-top:16px">← Go Home</a>
            </div>`;
        return;
    }

    const wl = isWishlisted(id);
    // FIX: use renamed calcDiscount()
    const disc = calcDiscount(product.price, product.oldPrice);

    document.title = `${product.name} — ShopEasy`;

    document.querySelector('.container').innerHTML = `
        <a href="javascript:history.back()" style="display:inline-flex;align-items:center;gap:6px;color:var(--muted);text-decoration:none;font-size:0.85rem;margin-bottom:32px;transition:color 0.3s" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--muted)'">← Back</a>
        <div class="product-detail">
            <div class="product-detail-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <p class="detail-category">${product.category}</p>
                <h2>${product.name}</h2>
                <div class="detail-rating">
                    <span class="stars" style="font-size:1rem">${starsHTML(product.rating)}</span>
                    <span style="font-size:0.85rem;color:var(--muted)">${product.rating} · 128 reviews</span>
                </div>
                <div class="detail-price-row">
                    <span class="detail-price">₹${product.price.toLocaleString()}</span>
                    ${product.oldPrice ? `<span class="price-old" style="font-size:1rem">₹${product.oldPrice.toLocaleString()}</span>` : ''}
                    ${disc ? `<span style="background:rgba(58,158,110,0.15);color:#3a9e6e;font-size:0.8rem;font-weight:700;padding:4px 10px;border-radius:10px">${disc}</span>` : ''}
                </div>
                <p class="detail-desc">${product.desc}</p>
                <div class="specs-grid">
                    ${product.desc.split('|').map(s => `<div class="spec-item"><strong>${s.trim().split(' ').slice(0, 2).join(' ')}</strong>${s.trim().split(' ').slice(2).join(' ')}</div>`).join('')}
                </div>
                <div class="detail-btns">
                    <button class="btn" style="padding:14px 28px;font-size:0.9rem" onclick="addToCart(${product.id})">🛒 Add to Cart</button>
                    <button class="btn btn-ghost ${wl ? 'active' : ''}" style="padding:14px 20px" data-id="${product.id}" onclick="toggleWishlist(${product.id});this.innerHTML=isWishlisted(${product.id})?'♥ Wishlisted':'♡ Wishlist'">
                        ${wl ? '♥ Wishlisted' : '♡ Wishlist'}
                    </button>
                </div>
                <div style="margin-top:24px;padding:16px;background:var(--surface2);border-radius:12px;font-size:0.82rem;color:var(--muted);line-height:1.8">
                    ✓ Free delivery on orders above ₹500 &nbsp;&nbsp; ✓ 7-day returns &nbsp;&nbsp; ✓ Genuine product
                </div>
            </div>
        </div>

        <div style="margin-top:70px">
            <div class="section-eyebrow">You may also like</div>
            <h2 class="section-title" style="margin-bottom:28px">Related Products</h2>
            <div class="grid" id="related-grid"></div>
        </div>`;

    const related = products.filter(p => p.category === product.category && p.id !== id).slice(0, 4);
    displayProducts(related, 'related-grid');
    updateCartCount();
}

// ================= SCROLL FADE =================

function observeFadeUp() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

// ================= PAGE LOAD =================

window.onload = function () {
    updateCartCount();
    displayCart();

    const page = window.location.pathname;

    if (page.includes('product.html')) {
        displayProductDetails();
    } else if (page.includes('products.html')) {
        displayProducts(products);
    }

    observeFadeUp();
};