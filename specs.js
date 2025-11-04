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
                <button class="btn-primary specs-add">Agregar</button>
                <button class="btn-secondary specs-done">Listo</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector(".specs-close");
    const addBtn = overlay.querySelector(".specs-add");
    const doneBtn = overlay.querySelector(".specs-done");
    const qtyInput = overlay.querySelector(".qty-input");

    function openModal() {
        document.body.dataset.specsActive = "true";
        overlay.classList.add("open");
        // reset cantidad a 1 al abrir
        qtyInput.value = "1";
    }

    function closeModal() {
        overlay.classList.remove("open");
        delete document.body.dataset.specsActive;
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
        const colorBtn = overlay.querySelector(".specs-colors .option.selected");
        const sizeBtn = overlay.querySelector(".specs-sizes .option.selected");
        const qty = parseInt(qtyInput.value, 10) || 1;
        if (!colorBtn || !sizeBtn) {
            // marcar campos si faltan
            [overlay.querySelector(".specs-colors"), overlay.querySelector(".specs-sizes")]
                .forEach(el => el.classList.add("required"));
            return;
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
        
        // reset cantidad para siguiente selección
        qtyInput.value = "1";
        // Limpiar selecciones de color y talla
        overlay.querySelectorAll(".option.selected").forEach(o => o.classList.remove("selected"));
    });

    doneBtn.addEventListener("click", () => {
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


