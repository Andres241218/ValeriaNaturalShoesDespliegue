document.addEventListener("DOMContentLoaded", () => {
    // Crear overlay y modal
    const overlay = document.createElement("div");
    overlay.className = "specs-overlay";
    overlay.innerHTML = `
        <div class="specs-modal" role="dialog" aria-modal="true" aria-label="Selecciona especificaciones">
            <div class="specs-header">
                <h3>Selecciona opciones</h3>
                <button class="specs-close" aria-label="Cerrar">×</button>
            </div>
            <div class="specs-body">
                <p class="specs-hint">Selecciona color, talla y cantidad antes de agregar al carrito. Si omites alguno, usaremos la primera opción disponible.</p>
                <div class="specs-field">
                    <label>Color</label>
                    <div class="specs-options specs-colors">
                        <button class="option color" data-value="Negro" data-color="#000" aria-label="Negro"></button>
                        <button class="option color" data-value="Marrón" data-color="#795548" aria-label="Marrón"></button>
                        <button class="option color" data-value="Blanco" data-color="#fff" aria-label="Blanco"></button>
                        <button class="option color" data-value="Dorado" data-color="#D4AF37" aria-label="Dorado"></button>
                        <button class="option color" data-value="Azul" data-color="#1e3a8a" aria-label="Azul"></button>
                        <button class="option color" data-value="Rojo" data-color="#DC2626" aria-label="Rojo"></button>
                    </div>
                </div>
                <div class="specs-field">
                    <label>Talla</label>
                    <div class="specs-options specs-sizes">
                        <button class="option" data-value="34">34</button>
                        <button class="option" data-value="35">35</button>
                        <button class="option" data-value="36">36</button>
                        <button class="option" data-value="37">37</button>
                        <button class="option" data-value="38">38</button>
                        <button class="option" data-value="39">39</button>
                        <button class="option" data-value="40">40</button>
                    </div>
                </div>
                <div class="specs-field">
                    <label>Cantidad</label>
                    <div class="specs-qty">
                        <button class="qty-btn" data-op="-">-</button>
                        <input class="qty-input" type="text" value="1" readonly>
                        <button class="qty-btn" data-op="+">+</button>
                    </div>
                </div>
            </div>
            <div class="specs-actions">
                <button class="btn-primary specs-add">Agregar al carrito</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector(".specs-close");
    const addBtn = overlay.querySelector(".specs-add");
    const hintEl = overlay.querySelector(".specs-hint");
    const defaultHintMessage = hintEl?.textContent || "";
    const qtyInput = overlay.querySelector(".qty-input");
    let feedbackTimer = null;

    function showFeedback(message) {
        const existing = document.querySelector(".specs-feedback");
        if (existing) existing.remove();
        const banner = document.createElement("div");
        banner.className = "specs-feedback";
        banner.textContent = message;
        banner.style.cssText = [
            "position:fixed",
            "top:24px",
            "left:50%",
            "transform:translateX(-50%)",
            "background:linear-gradient(135deg,#8B4513 0%,#DEB887 100%)",
            "color:#ffffff",
            "padding:12px 18px",
            "border-radius:12px",
            "box-shadow:0 20px 38px rgba(139,69,19,0.28)",
            "font-family:'Poppins', Arial, sans-serif",
            "font-size:15px",
            "font-weight:600",
            "z-index:2200",
            "display:flex",
            "align-items:center",
            "gap:10px",
            "letter-spacing:0.3px"
        ].join(";");
        const icon = document.createElement("span");
        icon.textContent = "✨";
        icon.style.fontSize = "18px";
        icon.setAttribute("aria-hidden", "true");
        banner.textContent = "";
        banner.appendChild(icon);
        const text = document.createElement("span");
        text.textContent = message;
        banner.appendChild(text);
        document.body.appendChild(banner);
        if (feedbackTimer) clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => {
            banner.remove();
        }, 2800);
    }

    function openModal() {
        document.body.dataset.specsActive = "true";
        overlay.classList.add("open");
        // reset cantidad a 1 al abrir
        qtyInput.value = "1";
        if (hintEl) hintEl.textContent = defaultHintMessage;
        overlay.querySelectorAll(".specs-options").forEach(el => el.classList.remove("required"));
    }

    function closeModal() {
        overlay.classList.remove("open");
        delete document.body.dataset.specsActive;
        overlay.querySelectorAll(".option.selected").forEach(o => o.classList.remove("selected"));
        overlay.querySelectorAll(".specs-options").forEach(el => el.classList.remove("required"));
        qtyInput.value = "1";
        if (hintEl) hintEl.textContent = defaultHintMessage;
    }

    // Pintar swatches de color según data-color
    overlay.querySelectorAll('.specs-colors .option.color').forEach((el) => {
        const color = el.getAttribute('data-color') || '#000';
        el.style.setProperty('--swatch', color);
    });

    // Selección de color/talla con resaltado
    overlay.addEventListener("click", (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;

        if (target.matches(".qty-btn")) {
            const op = target.getAttribute("data-op");
            const n = parseInt(qtyInput.value, 10) || 1;
            if (op === "+") qtyInput.value = String(Math.min(99, n + 1));
            if (op === "-") qtyInput.value = String(Math.max(1, n - 1));
        }

        if (target.matches(".specs-close")) {
            closeModal();
        }

        if (target.matches(".option")) {
            const group = target.parentElement;
            group.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
            target.classList.add("selected");
        }
    });

    // Variable para almacenar el producto actual
    let currentProduct = null;

    addBtn.addEventListener("click", () => {
        let colorBtn = overlay.querySelector(".specs-colors .option.selected");
        let sizeBtn = overlay.querySelector(".specs-sizes .option.selected");
        const qty = parseInt(qtyInput.value, 10) || 1;
        const defaultsApplied = [];

        if (!colorBtn) {
            const firstColor = overlay.querySelector(".specs-colors .option");
            if (firstColor) {
                firstColor.classList.add("selected");
                colorBtn = firstColor;
                defaultsApplied.push(`el color ${firstColor.dataset.value || "inicial"}`);
            }
        }

        if (!sizeBtn) {
            const firstSize = overlay.querySelector(".specs-sizes .option");
            if (firstSize) {
                firstSize.classList.add("selected");
                sizeBtn = firstSize;
                const sizeLabel = firstSize.dataset.value || firstSize.textContent?.trim() || "inicial";
                defaultsApplied.push(`la talla ${sizeLabel}`);
            }
        }

        overlay.querySelectorAll(".specs-options").forEach(el => el.classList.remove("required"));

        if (!colorBtn || !sizeBtn) {
            console.warn("No hay opciones de color o talla disponibles para aplicar por defecto.");
            return;
        }

        if (defaultsApplied.length && hintEl) {
            hintEl.textContent = `No seleccionaste opciones, se aplicó automáticamente ${defaultsApplied.join(" y ")}.`;
        } else if (hintEl) {
            hintEl.textContent = defaultHintMessage;
        }
        
        // Obtener datos del producto actual
        if (!currentProduct) {
            console.error("No hay producto seleccionado");
            return;
        }
        
        // Obtener color y talla seleccionados
        let selectedColor = colorBtn.getAttribute("data-color") || "";
        // Normalizar el color para que coincida con el formato usado en los productos
        selectedColor = normalizeColor(selectedColor);
        const selectedSize = sizeBtn.getAttribute("data-value") || "";
        
        // Agregar producto al carrito con todas las especificaciones
        if (typeof window.addProductToCart === "function") {
            window.addProductToCart({
                name: currentProduct.name,
                ref: currentProduct.ref,
                price: currentProduct.price,
                image: currentProduct.image,
                color: selectedColor,
                size: selectedSize,
                qty: qty
            });
        }
        
        showFeedback("Producto agregado exitosamente.");
        closeModal();
    });

    function normalizePriceFromText(text) {
        const digits = (text || "").replace(/[^0-9]/g, "");
        return digits ? parseInt(digits, 10) : 0;
    }

    // Interceptar clicks en botones "Agregar" de productos
    document.body.addEventListener("click", (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;
        const btn = target.closest(".add-to-cart");
        if (btn) {
            e.preventDefault();
            e.stopPropagation();
            
            // Extraer datos del producto
            const card = btn.closest(".product-card");
            if (card) {
                const name = card.querySelector(".product-name")?.textContent?.trim() || "Producto";
                const refText = card.querySelector(".product-ref")?.textContent || "";
                const refMatch = refText.match(/REF\s*:?\s*([A-Z]-?\d+)/i);
                const ref = refMatch ? refMatch[1].toUpperCase() : refText.replace(/REF\s*:?/i, "").trim();
                const priceText = card.querySelector(".product-price")?.textContent || "";
                const price = normalizePriceFromText(priceText);
                const image = card.querySelector("img")?.getAttribute("src") || "";
                
                // Guardar producto actual para usar en "Agregar"
                currentProduct = { name, ref, price, image };
                
                // Actualizar colores disponibles según el producto
                updateColorOptions(card);
                
                openModal();
            }
        }
    }, true);

    function normalizeColor(color) {
        if (!color) return "";
        let normalized = color.trim().toLowerCase();
        // Normalizar formatos comunes para que coincidan con addcart.js
        if (normalized === "#000" || normalized === "#000000") return "#000000";
        if (normalized === "#fff" || normalized === "#ffffff") return "#ffffff";
        // Mantener otros colores como están
        return normalized;
    }

    function updateColorOptions(card) {
        const productColor = card.dataset?.color || "";
        const colorButtons = overlay.querySelectorAll(".specs-colors .option.color");
        
        // Si el producto tiene un color específico, resaltarlo
        if (productColor) {
            const normProduct = normalizeColor(productColor);
            colorButtons.forEach((btn) => {
                const btnColor = btn.getAttribute("data-color") || "";
                const normBtn = normalizeColor(btnColor);
                if (normProduct === normBtn || (normProduct && normBtn && normProduct.replace(/^#/, "") === normBtn.replace(/^#/, ""))) {
                    btn.classList.add("selected");
                }
            });
        }
    }
});


