const categories = [
    { id: "all", name: "All", image:"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=260&q=85" },
    { id: "fruits", name: "Fruits", image:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=260&q=85" },
    { id: "vegetables", name: "Vegetables", image:"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=260&q=85" },
    { id: "dairy", name: "Dairy", image:"https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=260&q=85" },
    { id: "snacks", name: "Snacks", image:"https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=260&q=85" },
    { id: "beverages", name: "Drinks", image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=260&q=85" }
];

const products = [
    { id:"banana", name:"Fresh Banana - 500 g", price:42, oldPrice:55, category:"fruits", unit:"500 g", image:"https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=500&q=80" },
    { id:"apple", name:"Royal Gala Apple - 4 pcs", price:110, oldPrice:140, category:"fruits", unit:"4 pcs", image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80" },
    { id:"tomato", name:"Fresh Tomato - 1 kg", price:38, oldPrice:50, category:"vegetables", unit:"1 kg", image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=500&q=80" },
    { id:"potato", name:"Farm Fresh Potato - 1 kg", price:35, oldPrice:45, category:"vegetables", unit:"1 kg", image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80" },
    { id:"milk", name:"Full Cream Milk - 1 L", price:68, oldPrice:72, category:"dairy", unit:"1 L", image:"https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80" },
    { id:"curd", name:"Fresh Curd - 400 g", price:45, oldPrice:50, category:"dairy", unit:"400 g", image:"https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=500&q=80" },
    { id:"bread", name:"Whole Wheat Bread", price:55, oldPrice:65, category:"dairy", unit:"400 g", image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80" },
    { id:"chips", name:"Classic Salted Chips", price:20, oldPrice:25, category:"snacks", unit:"52 g", image:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80" },
    { id:"cookies", name:"Chocolate Cookies", price:80, oldPrice:95, category:"snacks", unit:"200 g", image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80" },
    { id:"juice", name:"Orange Juice - 1 L", price:99, oldPrice:120, category:"beverages", unit:"1 L", image:"https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=500&q=80" },
    { id:"cola", name:"Cola Soft Drink - 750 ml", price:45, oldPrice:55, category:"beverages", unit:"750 ml", image:"https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?auto=format&fit=crop&w=500&q=80" },
    { id:"egg", name:"Farm Eggs - 6 pcs", price:75, oldPrice:90, category:"dairy", unit:"6 pcs", image:"https://images.unsplash.com/photo-1587486913049-53fc88980cfc?auto=format&fit=crop&w=500&q=80" }
];

const productGrid = document.getElementById("product-grid");
const categoryGrid = document.getElementById("category-grid");
const cartItems = document.getElementById("cart-items");
const cartDrawer = document.getElementById("cart-drawer");
const backdrop = document.getElementById("backdrop");
const searchInput = document.getElementById("search");
const toast = document.getElementById("toast");
const emptyState = document.getElementById("empty-state");
const clearFilter = document.getElementById("clear-filter");
const searchCategoryPanel = document.getElementById("search-category-panel");
const categoryRail = categoryGrid;
const productRail = productGrid;
let activeCategory = "all";
let cart = loadCart();
let toastTimer;

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("quickkart-cart"));
        return Array.isArray(saved) ? saved.filter(item => products.some(p => p.id === item.id) && Number(item.quantity) > 0) : [];
    } catch (error) {
        console.warn("Could not read saved cart", error);
        return [];
    }
}

function saveCart() {
    try { localStorage.setItem("quickkart-cart", JSON.stringify(cart)); }
    catch (error) { console.warn("Could not save cart", error); }
}

function formatPrice(value) { return `₹${value.toLocaleString("en-IN")}`; }

function renderCategories() {
    categoryGrid.innerHTML = categories.map(category => `
        <button class="category-card ${category.id === activeCategory ? "active" : ""}" type="button" data-category="${category.id}">
            <img src="${category.image}" alt="${category.name}" loading="lazy"><strong>${category.name}</strong>
        </button>
    `).join("");
}

function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(product =>
        (activeCategory === "all" || product.category === activeCategory)
        && (product.name.toLowerCase().includes(query) || product.category.includes(query))
    );
    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-content">
                <span class="delivery-time">⚡ 10 MIN</span>
                <h3>${product.name}</h3>
                <p class="product-meta">${product.unit}</p>
                <div class="product-bottom">
                    <div class="price"><strong>${formatPrice(product.price)}</strong><small>${formatPrice(product.oldPrice)}</small></div>
                    <button class="add-button" type="button" data-add="${product.id}">ADD</button>
                </div>
            </div>
        </article>
    `).join("");
    emptyState.hidden = filtered.length > 0;
    clearFilter.hidden = activeCategory === "all" && !query;
    document.getElementById("product-section-title").textContent =
        activeCategory === "all" ? (query ? "Search results" : "All products") :
        categories.find(c => c.id === activeCategory).name;
}

function addToCart(id) {
    const item = cart.find(candidate => candidate.id === id);
    item ? item.quantity++ : cart.push({ id, quantity: 1 });
    saveCart();
    renderCart();
    showToast(`${products.find(p => p.id === id).name} added`);
}

function changeQuantity(id, amount) {
    const item = cart.find(candidate => candidate.id === id);
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) cart = cart.filter(candidate => candidate.id !== id);
    saveCart();
    renderCart();
}

function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    document.getElementById("cart-summary").textContent = `${count} item${count === 1 ? "" : "s"}`;
    document.getElementById("item-total").textContent = formatPrice(total);
    document.getElementById("cart-total").textContent = formatPrice(total);
    if (!cart.length) {
        cartItems.innerHTML = `<div class="empty-cart"><span>🛒</span><h3>Your cart is empty</h3><p>Add groceries to get started.</p></div>`;
        return;
    }
    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";
        return `<article class="cart-item">
            <img src="${product.image}" alt="">
            <div><h3>${product.name}</h3><p>${product.unit} · ${formatPrice(product.price)}</p>
                <div class="quantity-controls">
                    <button type="button" data-change="${product.id}" data-amount="-1" aria-label="Decrease">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-change="${product.id}" data-amount="1" aria-label="Increase">+</button>
                </div>
            </div>
            <button class="remove-button" type="button" data-remove="${product.id}" aria-label="Remove">×</button>
        </article>`;
    }).join("");
}

function openCart() {
    cartDrawer.classList.add("open");
    backdrop.hidden = false;
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    document.getElementById("close-cart").focus();
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    setTimeout(() => backdrop.hidden = true, 280);
}

function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openCategoryPanel() {
    searchCategoryPanel.hidden = false;
}

function closeCategoryPanel() {
    searchCategoryPanel.hidden = true;
}

function scrollRail(rail, direction) {
    const amount = Math.max(280, rail.clientWidth * .75);
    rail.scrollBy({ left: amount * direction, behavior: "smooth" });
}

function enableRailInteraction(rail, interactiveSelector = "") {
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragging = false;

    rail.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (interactiveSelector && event.target.closest(interactiveSelector)) return;
        dragging = true;
        dragStartX = event.clientX;
        dragStartScroll = rail.scrollLeft;
        rail.classList.add("dragging");
        rail.setPointerCapture(event.pointerId);
    });
    rail.addEventListener("pointermove", event => {
        if (!dragging) return;
        rail.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
    });
    rail.addEventListener("pointerup", event => {
        dragging = false;
        rail.classList.remove("dragging");
        rail.releasePointerCapture(event.pointerId);
    });
    rail.addEventListener("pointercancel", () => {
        dragging = false;
        rail.classList.remove("dragging");
    });
    rail.addEventListener("wheel", event => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        event.preventDefault();
        rail.scrollLeft += event.deltaY;
    }, { passive: false });
}

function openLogin() {
    document.getElementById("modal-backdrop").hidden = false;
    document.getElementById("login-modal").hidden = false;
    document.getElementById("phone").focus();
}
function closeLogin() {
    document.getElementById("modal-backdrop").hidden = true;
    document.getElementById("login-modal").hidden = true;
}

categoryGrid.addEventListener("click", event => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    activeCategory = card.dataset.category;
    renderCategories();
    renderProducts();
    closeCategoryPanel();
    document.querySelector(".products-section").scrollIntoView({ behavior:"smooth" });
});
productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
});
cartItems.addEventListener("click", event => {
    const change = event.target.closest("[data-change]");
    const remove = event.target.closest("[data-remove]");
    if (change) changeQuantity(change.dataset.change, Number(change.dataset.amount));
    if (remove) {
        cart = cart.filter(item => item.id !== remove.dataset.remove);
        saveCart(); renderCart();
    }
});
searchInput.addEventListener("input", renderProducts);
searchInput.addEventListener("focus", openCategoryPanel);
searchInput.addEventListener("blur", event => {
    if (!searchCategoryPanel.contains(event.relatedTarget)) closeCategoryPanel();
});
document.getElementById("start-shopping").addEventListener("click", () => {
    searchInput.focus();
    openCategoryPanel();
});
document.getElementById("close-category-panel").addEventListener("click", closeCategoryPanel);
clearFilter.addEventListener("click", () => { activeCategory = "all"; searchInput.value = ""; renderCategories(); renderProducts(); });
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
backdrop.addEventListener("click", closeCart);
document.getElementById("login-button").addEventListener("click", openLogin);
document.getElementById("close-modal").addEventListener("click", closeLogin);
document.getElementById("modal-backdrop").addEventListener("click", closeLogin);
document.getElementById("continue-login").addEventListener("click", () => {
    const phone = document.getElementById("phone").value.trim();
    if (!/^\d{10}$/.test(phone)) { showToast("Enter a valid 10-digit number"); return; }
    closeLogin(); showToast("Demo login successful");
});
document.getElementById("checkout").addEventListener("click", () => {
    if (!cart.length) { showToast("Your cart is empty"); return; }
    showToast("Payment gateway can be connected here");
});
document.getElementById("location-button").addEventListener("click", () => showToast("Location selection is ready for maps integration"));
document.getElementById("category-left").addEventListener("click", () => scrollRail(categoryRail, -1));
document.getElementById("category-right").addEventListener("click", () => scrollRail(categoryRail, 1));
document.getElementById("products-left").addEventListener("click", () => scrollRail(productRail, -1));
document.getElementById("products-right").addEventListener("click", () => scrollRail(productRail, 1));
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (cartDrawer.classList.contains("open")) closeCart();
        if (!document.getElementById("login-modal").hidden) closeLogin();
    }
});

renderCategories();
renderProducts();
renderCart();
enableRailInteraction(categoryRail, "button");
enableRailInteraction(productRail, "[data-add]");
