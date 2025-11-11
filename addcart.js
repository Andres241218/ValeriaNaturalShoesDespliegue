document.addEventListener("DOMContentLoaded", () => {
    const COUNT_KEY = "cartCount";
    const ITEMS_KEY = "cartItems";
    const FAVORITES_KEY = "favoriteItems";

    function getCount() {
        const raw = localStorage.getItem(COUNT_KEY);
        const n = parseInt(raw || "0", 10);
        return Number.isFinite(n) && n >= 0 ? n : 0;
    }

    function setCount(n) {
        localStorage.setItem(COUNT_KEY, String(n));
        const badge = document.querySelector(".cart-count");
        if (badge) badge.textContent = String(n);
    }

    function getItems() {
        try {
            const raw = localStorage.getItem(ITEMS_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function setItems(items) {
        localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    }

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

    function normalizePriceFromText(text) {
        const digits = (text || "").replace(/[^0-9]/g, "");
        return digits ? parseInt(digits, 10) : 0;
    }

    function normalizeColorForKey(color) {
        if (!color) return "";
        let normalized = color.trim().toLowerCase();
        // Normalizar formatos comunes
        if (normalized === "#000" || normalized === "#000000") return "#000000";
        if (normalized === "#fff" || normalized === "#ffffff") return "#ffffff";
        return normalized;
    }

    function addItemToStorage(product) {
        const items = getItems();
        const normColor = normalizeColorForKey(product.color || "");
        const key = (product.ref || "") + "|" + normColor + "|" + (product.size || "");
        const existing = items.find((it) => {
            const itNormColor = normalizeColorForKey(it.color || "");
            return ((it.ref||"") + "|" + itNormColor + "|" + (it.size||"")) === key;
        });
        if (existing) {
            existing.qty = (existing.qty || 1) + (product.qty || 1);
        } else {
            items.push({
                name: product.name || "Producto",
                ref: product.ref || "",
                price: product.price || 0,
                image: product.image || "",
                color: normColor,
                size: product.size || "",
                qty: product.qty || 1,
            });
        }
        setItems(items);
    }

    function addItemToFavorites(product) {
        const items = getFavorites();
        const normColor = normalizeColorForKey(product.color || "");
        const key = (product.ref || "") + "|" + normColor + "|" + (product.size || "");
        const existing = items.find((it) => {
            const itNormColor = normalizeColorForKey(it.color || "");
            return ((it.ref||"") + "|" + itNormColor + "|" + (it.size||"")) === key;
        });
        if (existing) {
            existing.qty = (existing.qty || 1) + (product.qty || 1);
        } else {
            items.push({
                name: product.name || "Producto",
                ref: product.ref || "",
                price: product.price || 0,
                image: product.image || "",
                color: normColor,
                size: product.size || "",
                qty: product.qty || 1,
            });
        }
        setFavorites(items);
    }

    // Inicializar contador en la vista actual
    setCount(getCount());

    // Exponer funciones globales para integraciones (e.g., specs.js)
    window.incrementCart = function incrementCart(by = 1) {
        const next = getCount() + (Number.isFinite(by) ? by : 1);
        setCount(next);
    };

    window.addProductToCart = function addProductToCart(product) {
        const qty = product && Number.isFinite(product.qty) ? product.qty : 1;
        const payload = {
            name: product?.name,
            ref: product?.ref,
            price: product?.price,
            image: product?.image,
            color: product?.color,
            size: product?.size,
            qty,
        };
        addItemToStorage(payload);
        addItemToFavorites(payload);
        window.incrementCart(qty);
    };

    function handleAddToCartClick(e) {
        e.preventDefault();
        // Extraer datos del producto cercano
        const btnEl = e.target.closest(".add-to-cart");
        const card = btnEl && btnEl.closest(".product-card");
        const name = card?.querySelector(".product-name")?.textContent?.trim() || "Producto";
        const refText = card?.querySelector(".product-ref")?.textContent || "";
        const refMatch = refText.match(/REF\s*:?\s*([A-Z]-?\d+)/i);
        const ref = refMatch ? refMatch[1].toUpperCase() : refText.replace(/REF\s*:?/i, "").trim();
        const priceText = card?.querySelector(".product-price")?.textContent || "";
        const price = normalizePriceFromText(priceText);
        const image = card?.querySelector("img")?.getAttribute("src") || "";
        const color = card?.dataset?.color || "";
        const size = ""; // sin selección cuando no viene de specs
        const payload = { name, ref, price, image, color, size, qty: 1 };
        addItemToStorage(payload);
        addItemToFavorites(payload);
        window.incrementCart(1);
    }

    // Delegación por seguridad y para elementos presentes
    document.body.addEventListener("click", (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const btn = target.closest(".add-to-cart");
        if (btn) {
            if (document.body && document.body.dataset && document.body.dataset.specsActive === "true") {
                // Si el selector de especificaciones está activo, specs.js se encarga
                return;
            }
            handleAddToCartClick(e);
        }
    });
});


