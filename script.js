
const categoryData = {
    "Electronics": {
        items: [
            "Headphones", "Smart Watch", "Bluetooth Speaker",
            "Wireless Earbuds", "Gaming Mouse", "Keyboard",
            "Laptop Stand", "Power Bank", "Webcam", "USB Hub"
        ],
        prefixes: ["Premium", "Smart", "Wireless", "Ultra", "Classic", "Pro", "Digital", "Advanced", "Modern", "Elite"],
        min: 499, max: 49999,
        images: [
            "photo-1505740420928-5e560c06d30e",
            "photo-1523275335684-37898b6baf30",
            "photo-1608043152269-423dbba4e7e1",
            "photo-1606220945770-b5b6c2c55bf1",
            "photo-1527814050087-3793815479db",
            "photo-1587829741301-dc798b83add3",
            "photo-1527864550417-7fd91fc51a46",
            "photo-1609091839311-d5365f9ff1c5",
            "photo-1587826080692-f439cd0b70da",
            "photo-1625842268584-8f3296236761"
        ]
    },

    "Fashion": {
        items: [
            "Sneakers", "Denim Jacket", "Cotton T-Shirt",
            "Hoodie", "Formal Shirt", "Summer Dress",
            "Running Shoes", "Jeans", "Winter Jacket", "Casual Shirt"
        ],
        prefixes: ["Premium", "Casual", "Classic", "Trendy", "Elegant", "Urban", "Stylish", "Luxury", "Modern", "Everyday"],
        min: 499, max: 5999,
        images: [
            "photo-1542291026-7eec264c27ff",
            "photo-1543076447-215ad9ba6923",
            "photo-1521572163474-6864f9cf17ab",
            "photo-1556821840-3a63f95609a7",
            "photo-1598033129183-c4f50c736f10",
            "photo-1595777457583-95e059d581b8",
            "photo-1552674605-db6ffd4facb5",
            "photo-1541099649105-f69ad21f3246",
            "photo-1544923246-77307dd654cb",
            "photo-1603252109303-2751441dd157"
        ]
    },

    "Accessories": {
        items: [
            "Wrist Watch", "Leather Wallet", "Gold Necklace",
            "Sunglasses", "Bracelet", "Handbag",
            "Ring Set", "Pendant", "Earrings", "Travel Pouch"
        ],
        prefixes: ["Premium", "Elegant", "Minimal", "Luxury", "Classic", "Modern", "Designer", "Stylish", "Fashion", "Signature"],
        min: 299, max: 4999,
        images: [
            "photo-1523275335684-37898b6baf30",
            "photo-1627123424574-724758594e93",
            "photo-1599643478518-a784e5dc4c8f",
            "photo-1511499767150-a48a237f0083",
            "photo-1611591437281-460bfbe1220a",
            "photo-1584917865442-de89df76afd3",
            "photo-1605100804763-247f67b3557e",
            "photo-1617038220319-276d3cfab638",
            "photo-1535632066927-ab7c9ab60908",
            "photo-1553062407-98eeb64c6a62"
        ]
    },

    "Lifestyle": {
        items: [
            "Backpack", "Table Lamp", "Travel Duffel Bag",
            "Perfume", "Water Bottle", "Coffee Mug",
            "Desk Organizer", "Room Decor", "Travel Kit", "Cushion Set"
        ],
        prefixes: ["Premium", "Modern", "Travel", "Minimal", "Luxury", "Smart", "Classic", "Cozy", "Essential", "Designer"],
        min: 199, max: 5999,
        images: [
            "photo-1553062407-98eeb64c6a62",
            "photo-1507473885765-e6ed057f782c",
            "photo-1553062407-98eeb64c6a62",
            "photo-1541643600914-78b084683601",
            "photo-1602143407151-7111542de6e8",
            "photo-1514228742587-6b1558fcca3d",
            "photo-1498050108023-c5249f4df085",
            "photo-1616486338812-3dadae4b4ace",
            "photo-1476514525535-07fb3b4ae5f1",
            "photo-1584100936595-c0654b55a2e2"
        ]
    },

    "Beauty & Makeup": {
        items: [
            "Makeup Kit", "Lipstick Set", "Foundation",
            "Concealer", "Eyeliner", "Mascara",
            "Face Powder", "Blush Palette", "Makeup Brush Set", "Skincare Kit"
        ],
        prefixes: ["Premium", "Luxury", "Glow", "Radiant", "Beauty", "Flawless", "Glam", "Velvet", "Natural", "Professional"],
        min: 199, max: 4999,
        images: [
            "photo-1522335789203-aabd1fc54bc9",
            "photo-1586495777744-4413f21062fa",
            "photo-1596462502278-27bfdc403348",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1512496015851-a90fb38ba796",
            "photo-1596462502278-27bfdc403348",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1599733594230-6b823276abcc",
            "photo-1512496015851-a90fb38ba796",
            "photo-1608248543803-ba4f8c70ae0b"
        ]
    }
};

const products = [];
let nextProductId = 1;

Object.entries(categoryData).forEach(([category, data]) => {
    for (let i = 0; i < 10; i++) {
        const item = data.items[i];
        const id = nextProductId++;

        const price = Math.round(
            (data.min + ((i * 137 + 251) %
            (data.max - data.min + 1))) / 10
        ) * 10;

        products.push({
            id,
            name: `${data.prefixes[i]} ${item}`,
            category,
            price,
            description: `Discover this stylish ${item.toLowerCase()}, designed for everyday comfort and quality.`,
            image: `https://images.unsplash.com/${data.images[i]}?auto=format&fit=crop&w=600&q=80`
        });
    }
});


// 2. STORAGE

const CART_STORAGE_KEY = "zyvora_cart";
const ORDERS_STORAGE_KEY = "zyvora_orders";

function readStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error(error);
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(error);
        showToast("Unable to save browser data.");
    }
}

let cart = readStorage(CART_STORAGE_KEY, []);
let orders = readStorage(ORDERS_STORAGE_KEY, []);

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(orders)) orders = [];



// 4. SETTINGS

let activeCategory = "All";
let searchText = "";
let toastTimer;


// 5. HELPER FUNCTIONS

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function getCartTotal() {
    return cart.reduce((total, item) =>
        total + Number(item.price) * Number(item.quantity), 0);
}

function getCartQuantity() {
    return cart.reduce((total, item) =>
        total + Number(item.quantity), 0);
}

function saveCart() {
    saveStorage(CART_STORAGE_KEY, cart);
}


// 6. PRODUCT COUNT AND CATEGORY FILTERS

function updateProductCount() {
    const totalElement = document.getElementById("productTotal");

    if (totalElement) {
        totalElement.textContent = products.length;
    }

    const countElement = document.getElementById("productCount");

    if (countElement) {
        countElement.textContent = products.length + "+";
    }

    document.querySelectorAll("[data-total-products]").forEach(element => {
        element.textContent = products.length;
    });
}

function setupCategoryFilters() {
    const existingButtons = [
        ...document.querySelectorAll(".filter-btn")
    ];

    const filterParent = existingButtons[0]?.parentElement;

    if (filterParent) {
        Object.keys(categoryData).forEach(category => {
            const alreadyExists = existingButtons.some(button =>
                button.dataset.filter?.toLowerCase() === category.toLowerCase()
            );

            if (!alreadyExists) {
                const button = document.createElement("button");

                button.className = "filter-btn";
                button.dataset.filter = category;
                button.textContent = category;

                filterParent.appendChild(button);
            }
        });
    }
}


// 7. DISPLAY PRODUCTS

function renderProducts() {
    if (!productGrid) return;

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            activeCategory === "All" ||
            product.category.toLowerCase() === activeCategory.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (emptyMessage) {
        emptyMessage.style.display =
            filteredProducts.length ? "none" : "block";

        emptyMessage.textContent =
            "No products found. Try another search!";
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image" data-product="${product.id}">
                <img
                    src="${product.image}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x450/17152b/ffffff?text=ZYVORA'">

                <span class="product-badge">
                    ${escapeHTML(product.category)}
                </span>
            </div>

            <div class="product-info">
                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3 class="product-name" data-product="${product.id}">
                    ${escapeHTML(product.name)}
                </h3>

                <p class="product-description">
                    ${escapeHTML(product.description)}
                </p>

                <div class="product-bottom">
                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button class="add-btn" data-add="${product.id}">
                        + Add to Cart
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}


// 8. ADD TO CART

function addToCart(productId) {
    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showToast(product.name + " added to cart!");
}


// 9. UPDATE CART

function updateCart() {
    if (!cartItems) return;

    cart = cart.filter(item =>
        products.some(product => product.id === Number(item.id)) &&
        Number(item.quantity) > 0
    );

    cartItems.innerHTML = "";

    const totalQuantity = getCartQuantity();
    const totalPrice = getCartTotal();

    if (cartCount) cartCount.textContent = totalQuantity;
    if (drawerCount) drawerCount.textContent = totalQuantity;

    if (cartSubtotal) {
        cartSubtotal.textContent = formatPrice(totalPrice);
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(totalPrice);
    }

    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty!</p>
                <span>Discover something you love.</span>
            </div>
        `;

        saveCart();
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img
                src="${item.image}"
                alt="${escapeHTML(item.name)}"
                onerror="this.src='https://placehold.co/100x100/17152b/ffffff?text=ZYVORA'">

            <div>
                <h4>${escapeHTML(item.name)}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity">
                    <button data-minus="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-plus="${item.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-remove="${item.id}">
                ✕
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    saveCart();
}


// 10. CART ACTIONS

if (cartItems) {
    cartItems.addEventListener("click", event => {
        const plus = event.target.closest("[data-plus]");
        const minus = event.target.closest("[data-minus]");
        const remove = event.target.closest("[data-remove]");

        if (plus) {
            const item = cart.find(
                p => p.id === Number(plus.dataset.plus)
            );

            if (item) item.quantity++;

            updateCart();
        }

        if (minus) {
            const id = Number(minus.dataset.minus);

            const item = cart.find(p => p.id === id);

            if (item) item.quantity--;

            cart = cart.filter(p => p.quantity > 0);

            updateCart();
        }

        if (remove) {
            const id = Number(remove.dataset.remove);

            cart = cart.filter(p => p.id !== id);

            updateCart();

            showToast("Product removed from cart!");
        }
    });
}


// 11. CART DRAWER

function openCartDrawer() {
    if (cartDrawer) cartDrawer.classList.add("open");
    if (overlay) overlay.classList.add("show");
}

function closeCartDrawer() {
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
}

if (cartToggle) {
    cartToggle.addEventListener("click", openCartDrawer);
}

if (closeCart) {
    closeCart.addEventListener("click", closeCartDrawer);
}

if (overlay) {
    overlay.addEventListener("click", closeCartDrawer);
}


// 12. CLEAR CART

if (clearCart) {
    clearCart.addEventListener("click", () => {
        if (!cart.length) {
            showToast("Your cart is already empty!");
            return;
        }

        cart = [];

        updateCart();

        showToast("Cart cleared successfully!");
    });
}


// 13. PRODUCT DETAILS

function openProductDetails(productId) {
    const product = products.find(
        p => p.id === Number(productId)
    );

    if (!product || !productModal || !productDetails) return;

    productDetails.innerHTML = `
        <div class="product-detail-layout">

            <img
                src="${product.image}"
                alt="${escapeHTML(product.name)}"
                onerror="this.src='https://placehold.co/600x450/17152b/ffffff?text=ZYVORA'">

            <div>
                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h2>${escapeHTML(product.name)}</h2>

                <p>${escapeHTML(product.description)}</p>

                <strong class="detail-price">
                    ${formatPrice(product.price)}
                </strong>

                <button class="add-btn" data-add="${product.id}">
                    + Add to Cart
                </button>
            </div>

        </div>
    `;

    productModal.classList.add("show");
}

if (productGrid) {
    productGrid.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add]");
        const productElement = event.target.closest("[data-product]");

        if (addButton) {
            event.stopPropagation();

            addToCart(addButton.dataset.add);

            return;
        }

        if (productElement) {
            openProductDetails(productElement.dataset.product);
        }
    });
}

if (productDetails) {
    productDetails.addEventListener("click", event => {
        const button = event.target.closest("[data-add]");

        if (button) {
            addToCart(button.dataset.add);

            productModal.classList.remove("show");
        }
    });
}

if (closeProductModal) {
    closeProductModal.addEventListener("click", () => {
        productModal.classList.remove("show");
    });
}


// 14. CHECKOUT PREVIEW

function renderCheckout() {
    if (!checkoutItems || !checkoutTotal) return;

    checkoutItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("div");

        row.className = "checkout-row";

        row.innerHTML = `
            <span>
                ${escapeHTML(item.name)} × ${item.quantity}
            </span>

            <strong>
                ${formatPrice(item.price * item.quantity)}
            </strong>
        `;

        checkoutItems.appendChild(row);
    });

    checkoutTotal.textContent = formatPrice(getCartTotal());
}

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (!cart.length) {
            showToast("Please add products to your cart first!");
            return;
        }

        closeCartDrawer();

        renderCheckout();

        if (checkoutModal) {
            checkoutModal.classList.add("show");
        }
    });
}

if (closeCheckoutModal) {
    closeCheckoutModal.addEventListener("click", () => {
        checkoutModal.classList.remove("show");
    });
}


// 15. ORDER ID

function generateOrderId() {
    return "ZYV-" +
        Math.floor(100000 + Math.random() * 900000);
}


// 16. PLACE ORDER

if (checkoutForm) {
    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!cart.length) {
            showToast("Your cart is empty!");
            return;
        }

        const name = customerName.value.trim();
        const phone = customerPhone.value.trim();
        const address = customerAddress.value.trim();

        if (!name || !phone || !address) {
            showToast("Please fill in all customer details.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showToast("Enter a valid 10-digit phone number.");

            customerPhone.focus();

            return;
        }

        const orderTotal = getCartTotal();
        const orderId = generateOrderId();

        const newOrder = {
            orderId,

            customer: {
                name,
                phone,
                address
            },

            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),

            total: orderTotal,

            date: new Date().toLocaleString("en-IN"),

            status: "Order Placed"
        };

        orders.unshift(newOrder);

        saveStorage(ORDERS_STORAGE_KEY, orders);

        cart = [];

        updateCart();

        checkoutForm.reset();

        if (checkoutModal) {
            checkoutModal.classList.remove("show");
        }

        if (successOrderId) {
            successOrderId.textContent = orderId;
        }

        if (successOrderTotal) {
            successOrderTotal.textContent = formatPrice(orderTotal);
        }

        if (successModal) {
            successModal.classList.add("show");
        }

        showToast("Your order was placed successfully!");
    });
}


// 17. MY ORDERS

function renderOrders() {
    if (!ordersList) return;

    ordersList.innerHTML = "";

    if (!orders.length) {
        ordersList.innerHTML = `
            <div class="empty-orders">
                <h3>No orders yet!</h3>
                <p>Your placed orders will appear here.</p>
            </div>
        `;

        return;
    }

    orders.forEach(order => {
        const orderCard = document.createElement("div");

        orderCard.className = "order-card";

        const itemList = order.items.map(item =>
            `${escapeHTML(item.name)} × ${item.quantity}`
        ).join(", ");

        orderCard.innerHTML = `
            <h3>Order ${escapeHTML(order.orderId)}</h3>

            <p>
                <strong>Date:</strong>
                ${escapeHTML(order.date)}
            </p>

            <p>
                <strong>Name:</strong>
                ${escapeHTML(order.customer.name)}
            </p>

            <p>
                <strong>Phone:</strong>
                ${escapeHTML(order.customer.phone)}
            </p>

            <p>
                <strong>Address:</strong>
                ${escapeHTML(order.customer.address)}
            </p>

            <p>
                <strong>Products:</strong>
                ${itemList}
            </p>

            <p>
                <strong>Total:</strong>
                ${formatPrice(order.total)}
            </p>

            <span class="order-status">
                ${escapeHTML(order.status)}
            </span>

            <button
                class="delete-order-btn"
                data-delete-order="${escapeHTML(order.orderId)}">
                Delete Order
            </button>
        `;

        ordersList.appendChild(orderCard);
    });
}

if (ordersList) {
    ordersList.addEventListener("click", event => {
        const button = event.target.closest("[data-delete-order]");

        if (!button) return;

        if (!confirm("Are you sure you want to delete this order?")) {
            return;
        }

        orders = orders.filter(order =>
            order.orderId !== button.dataset.deleteOrder
        );

        saveStorage(ORDERS_STORAGE_KEY, orders);

        renderOrders();

        showToast("Order deleted successfully!");
    });
}

function openOrders() {
    renderOrders();

    if (ordersModal) {
        ordersModal.classList.add("show");
    }
}

if (ordersToggle) {
    ordersToggle.addEventListener("click", openOrders);
}

if (closeOrdersModal) {
    closeOrdersModal.addEventListener("click", () => {
        ordersModal.classList.remove("show");
    });
}


// 18. ORDER SUCCESS

if (closeSuccessModal) {
    closeSuccessModal.addEventListener("click", () => {
        successModal.classList.remove("show");
    });
}

if (viewMyOrders) {
    viewMyOrders.addEventListener("click", () => {
        successModal.classList.remove("show");

        openOrders();
    });
}


// 19. SEARCH

if (searchToggle && searchSection) {
    searchToggle.addEventListener("click", () => {
        searchSection.classList.toggle("show");

        if (
            searchSection.classList.contains("show") &&
            searchInput
        ) {
            searchInput.focus();
        }
    });
}

if (searchInput) {
    searchInput.addEventListener("input", () => {
        searchText = searchInput.value.trim().toLowerCase();

        renderProducts();
    });
}


// 20. CATEGORY FILTERS

function selectCategory(category) {
    activeCategory = category || "All";

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter.toLowerCase() ===
            activeCategory.toLowerCase()
        );
    });

    renderProducts();

    const section = document.getElementById("products");

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

document.addEventListener("click", event => {
    const categoryCard = event.target.closest(".category-card");

    if (categoryCard) {
        selectCategory(categoryCard.dataset.category || "All");
    }

    const filterButton = event.target.closest(".filter-btn");

    if (filterButton) {
        selectCategory(filterButton.dataset.filter || "All");
    }
});


// 21. ESCAPE KEY

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCartDrawer();

        [
            productModal,
            checkoutModal,
            ordersModal,
            successModal
        ].forEach(modal => {
            if (modal) {
                modal.classList.remove("show");
            }
        });
    }
});


// 22. INITIALIZE STORE

setupCategoryFilters();

updateProductCount();

renderProducts();

updateCart();

console.log("================================");
console.log("ZYVORA STORE LOADED SUCCESSFULLY");
console.log("TOTAL PRODUCTS:", products.length);

Object.keys(categoryData).forEach(category => {
    console.log(
        category + ":",
        products.filter(p => p.category === category).length
    );
});

console.log("================================");
