document.addEventListener("DOMContentLoaded", () => {
    const FAVORITES_KEY = "favoriteItems";
    const CART_KEY = "cartItems";
    const COUNT_KEY = "cartCount";

    const grid = document.querySelector(".favorites-grid");
    const emptyState = document.querySelector(".favorites-empty");

    if (!grid) return;

    function getFavorites() {
        try {
            const raw = localStorage.getItem(FAVORITES_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function setFavorites(items) {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
    }

    function getCartItems() {
        try {
            const raw = localStorage.getItem(CART_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function setCartItems(items) {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
    }

    function setCount(n) {
        localStorage.setItem(COUNT_KEY, String(n));
        document.querySelectorAll(".cart-count").forEach((badge) => {
            badge.textContent = String(n);
        });
    }

    function normalizeColor(color) {
        if (!color) return "";
        const normalized = color.trim().toLowerCase();
        if (normalized === "#000" || normalized === "#000000") return "#000000";
        if (normalized === "#fff" || normalized === "#ffffff") return "#ffffff";
        return normalized;
    }

    function getColorName(colorHex) {
        const map = {
            "#000": "Negro",
            "#000000": "Negro",
            "#795548": "Marrón",
            "#fff": "Blanco",
            "#ffffff": "Blanco",
            "#d4af37": "Dorado",
            "#1e3a8a": "Azul",
            "#dc2626": "Rojo",
        };
        const normalized = normalizeColor(colorHex);
        return map[normalized] || map[colorHex?.toLowerCase()?.trim()] || colorHex || "N/A";
    }

    function updateCartCount() {
        const items = getCartItems();
        const total = items.reduce((sum, it) => sum + (it.qty || 1), 0);
        setCount(total);
    }

    function addToCartFromFavorite(item) {
        const items = getCartItems();
        const normColor = normalizeColor(item.color || "");
        const key = (item.ref || "") + "|" + normColor + "|" + (item.size || "");
        const existing = items.find((it) => {
            const itNormColor = normalizeColor(it.color || "");
            return ((it.ref || "") + "|" + itNormColor + "|" + (it.size || "")) === key;
        });
        if (existing) {
            existing.qty = (existing.qty || 1) + (item.qty || 1);
        } else {
            items.push({
                name: item.name || "Producto",
                ref: item.ref || "",
                price: item.price || 0,
                image: item.image || "",
                color: normColor,
                size: item.size || "",
                qty: item.qty || 1,
            });
        }
        setCartItems(items);
        updateCartCount();
    }

    function renderFavorites() {
        const items = getFavorites();
        grid.innerHTML = "";

        if (!items.length) {
            if (emptyState) emptyState.classList.add("visible");
            return;
        }
        if (emptyState) emptyState.classList.remove("visible");

        items.forEach((it, index) => {
            const card = document.createElement("div");
            card.className = "product-card favorite-card";

            const colorLabel = it.color ? `<span class="item-spec">Color: ${getColorName(it.color)}</span>` : "";
            const sizeLabel = it.size ? `<span class="item-spec">Talla: ${it.size}</span>` : "";
            const specsHtml = (colorLabel || sizeLabel)
                ? `<div class="item-specs">${colorLabel}${sizeLabel ? " " + sizeLabel : ""}</div>`
                : "";

            card.innerHTML = `
                <div class="product-image">
                    <img src="${it.image || ""}" alt="${it.name || "Producto"}">
                </div>
                <div class="product-info">
                    <p class="product-name">${it.name || "Producto"}</p>
                    <p class="product-ref">REF: ${it.ref || ""}</p>
                    <p class="product-qty">Cantidad: ${it.qty || 1}</p>
                    ${specsHtml}
                    <div class="favorite-actions">
                        <button class="btn-primary buy-favorite" data-index="${index}">
                            Comprar
                        </button>
                        <button class="remove-favorite" data-index="${index}">
                            <i class="fas fa-times"></i> Quitar
                        </button>
                    </div>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    grid.addEventListener("click", (e) => {
        const buyBtn = e.target.closest(".buy-favorite");
        const removeBtn = e.target.closest(".remove-favorite");
        if (!buyBtn && !removeBtn) return;
        const idx = parseInt((buyBtn || removeBtn).dataset.index || "-1", 10);
        if (idx < 0) return;

        const items = getFavorites();
        const item = items[idx];
        if (!item) return;

        if (buyBtn) {
            addToCartFromFavorite(item);
            return;
        }

        if (removeBtn) {
            items.splice(idx, 1);
            setFavorites(items);
            renderFavorites();
            if (!items.length && emptyState) {
                emptyState.classList.add("visible");
            }
        }
    });

    renderFavorites();
    updateCartCount();
});

