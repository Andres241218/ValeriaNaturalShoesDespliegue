document.addEventListener("DOMContentLoaded", () => {
    const ITEMS_KEY = "cartItems";
    const COUNT_KEY = "cartCount";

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

    function setCount(n) {
        localStorage.setItem(COUNT_KEY, String(n));
        const badge = document.querySelector(".cart-count");
        if (badge) badge.textContent = String(n);
    }

    function formatCOP(n) {
        return "COP $" + (n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function normalizeColorForDisplay(color) {
        if (!color) return "";
        let normalized = color.trim().toLowerCase();
        if (normalized === "#000" || normalized === "#000000") return "#000000";
        if (normalized === "#fff" || normalized === "#ffffff") return "#ffffff";
        return normalized;
    }

    function getColorName(colorHex) {
        const colors = {
            "#000": "Negro",
            "#000000": "Negro",
            "#795548": "Marrón",
            "#fff": "Blanco",
            "#ffffff": "Blanco",
            "#d4af37": "Dorado",
            "#D4AF37": "Dorado",
            "#1e3a8a": "Azul",
            "#DC2626": "Rojo",
            "#dc2626": "Rojo",
        };
        const normalized = normalizeColorForDisplay(colorHex);
        return colors[normalized] || colors[colorHex?.toLowerCase().trim()] || colorHex || "N/A";
    }

    function renderCart() {
        const container = document.querySelector(".cart-items");
        if (!container) return;
        const items = getItems();
        container.innerHTML = "";
        // Habilitar/deshabilitar botón de checkout según haya items
        const checkoutBtn = document.querySelector(".checkout-btn");
        if (checkoutBtn) checkoutBtn.disabled = items.length === 0;
        let subtotal = 0;
        items.forEach((it, index) => {
            const itemTotal = (it.price || 0) * (it.qty || 1);
            subtotal += itemTotal;
            const el = document.createElement("div");
            el.className = "cart-item";
            const colorText = it.color ? `<span class="item-spec">Color: ${getColorName(it.color)}</span>` : '';
            const sizeText = it.size ? `<span class="item-spec">Talla: ${it.size}</span>` : '';
            const specsHtml = (colorText || sizeText) ? `<div class="item-specs">${colorText}${sizeText ? ' ' + sizeText : ''}</div>` : '';
            
            el.innerHTML = `
                <div class="item-image">
                    <img src="${it.image || ''}" alt="${it.name || 'Producto'}">
                </div>
                <div class="item-info">
                    <p class="item-name">${it.name || 'Producto'}</p>
                    <p class="item-ref">REF: ${it.ref || ''}</p>
                    ${specsHtml}
                    <div class="item-controls">
                        <div class="qty" data-index="${index}">
                            <button class="qty-btn qty-dec">-</button>
                            <input class="qty-input" type="text" value="${it.qty || 1}" readonly>
                            <button class="qty-btn qty-inc">+</button>
                        </div>
                        <p class="item-price">${formatCOP(itemTotal)}</p>
                        <button class="remove-btn" data-index="${index}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>`;
            container.appendChild(el);
        });

        // Totales
        const summary = {
            subtotalEl: document.querySelector(".cart-summary .summary-row:nth-child(2) .summary-value"),
            totalEl: document.querySelector(".cart-summary .summary-row.total .summary-value"),
        };
        if (summary.subtotalEl) summary.subtotalEl.textContent = formatCOP(subtotal);
        if (summary.totalEl) summary.totalEl.textContent = formatCOP(subtotal);

        // Eventos de cantidad y eliminar
        container.addEventListener("click", onControlsClick, { once: true, capture: false });
    }

    function onControlsClick(e) {
        const dec = e.target.closest(".qty-dec");
        const inc = e.target.closest(".qty-inc");
        const rem = e.target.closest(".remove-btn");
        if (!dec && !inc && !rem) return;
        let items = getItems();
        if (inc || dec) {
            const qtyBox = e.target.closest(".qty");
            if (!qtyBox) return;
            const idx = parseInt(qtyBox.dataset.index || "-1", 10);
            if (idx < 0 || idx >= items.length) return;
            const step = inc ? 1 : -1;
            items[idx].qty = Math.max(1, (items[idx].qty || 1) + step);
            setItems(items);
            renderCart();
            syncCount();
            return;
        }
        if (rem) {
            const idx = parseInt(rem.dataset.index || "-1", 10);
            if (idx >= 0) {
                items.splice(idx, 1);
                setItems(items);
                renderCart();
                syncCount();
            }
        }
    }

    function syncCount() {
        const items = getItems();
        const count = items.reduce((sum, it) => sum + (it.qty || 1), 0);
        setCount(count);
    }

    renderCart();
    syncCount();
});


