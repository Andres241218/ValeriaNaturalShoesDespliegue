document.addEventListener("DOMContentLoaded", () => {
    // Normaliza precios y agrega data-price en cada tarjeta
    const cards = Array.from(document.querySelectorAll(".product-card"));

    function parsePrice(text) {
        if (!text) return NaN;
        const digits = text.replace(/[^0-9]/g, "");
        return digits ? parseInt(digits, 10) : NaN;
    }

    function formatCOP(n) {
        return "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    // 0) Asignar color y tallas por defecto si no existen (según índice)
    const colorPalette = ["#000", "#795548", "#fff", "#D4AF37"]; // negro, marrón, blanco, dorado

    cards.forEach((card, idx) => {
        const priceEl = card.querySelector(".product-price");
        if (!priceEl) return;
        const value = parsePrice(priceEl.textContent);
        if (!Number.isNaN(value)) {
            card.dataset.price = String(value);
            const icon = priceEl.querySelector("i");
            const label = formatCOP(value);
            if (icon) {
                priceEl.innerHTML = icon.outerHTML + " " + label;
            } else {
                priceEl.textContent = label;
            }
        }

        // Asignar color si no existe
        if (!card.dataset.color) {
            const color = colorPalette[idx % colorPalette.length];
            card.dataset.color = color.toLowerCase();
        }
        // Asignar tallas en algunos productos (no todos) para permitir filtros
        if (!card.dataset.sizes) {
            const mod = idx % 4;
            if (mod === 0) card.dataset.sizes = "34,35,36";
            else if (mod === 1) card.dataset.sizes = "36,37,38";
            else if (mod === 2) card.dataset.sizes = "38,39,40";
            else card.dataset.sizes = ""; // sin tallas (para que el filtro pueda excluir)
        }
    });

    function getActiveRange() {
        // Rango por lista predefinida
        const activeLi = document.querySelector(".filter-price .range-list li.selected");
        if (activeLi) {
            const txt = activeLi.textContent || "";
            const norm = txt.toLowerCase().replace(/\./g, "");
            if (norm.includes("hasta") && norm.includes("60000")) {
                return { min: 0, max: 60000 };
            }
            if (norm.includes("65000") && norm.includes("80000")) {
                return { min: 65000, max: 80000 };
            }
            if (norm.includes("85") || norm.includes("85000") || norm.includes("más de 85000")) {
                return { min: 85000, max: Infinity };
            }
        }
        // Rango por inputs personalizados (buscar en cualquiera de los módulos de filtros)
        function getLastValid(selector) {
            let value = NaN;
            document.querySelectorAll(selector).forEach((input) => {
                const parsed = parsePrice(input.value || "");
                if (!Number.isNaN(parsed)) {
                    value = parsed;
                }
            });
            return value;
        }

        const min = getLastValid(".filter-price input[placeholder='Mínimo']");
        const max = getLastValid(".filter-price input[placeholder='Máximo']");
        const hasMin = !Number.isNaN(min);
        const hasMax = !Number.isNaN(max);
        if (hasMin || hasMax) {
            return { min: hasMin ? min : 0, max: hasMax ? max : Infinity };
        }
        return null; // sin filtro
    }

    function getActiveSize() {
        const btn = document.querySelector(".filter-sizes .option.selected");
        if (!btn) return null;
        const size = (btn.textContent || "").trim();
        return size || null;
    }

    function getActiveColor() {
        const btn = document.querySelector(".filter-colors .option.color.selected");
        if (!btn) return null;
        const swatch = btn.style.getPropertyValue("--swatch");
        const color = (swatch || "").trim();
        // Normalizar formato de color para comparación
        return color ? color.toLowerCase() : null;
    }

    function applyFilter() {
        const range = getActiveRange();
        const size = getActiveSize();
        const color = getActiveColor();
        cards.forEach((card) => {
            const p = parseInt(card.dataset.price || "0", 10);
            const inPrice = !range || (p >= range.min && p <= range.max);
            // Comparar colores normalizados (sin espacios, minúsculas)
            // Soporte para múltiples colores separados por comas
            const cardColors = (card.dataset.color || "").split(",").map(c => c.trim().toLowerCase()).filter(Boolean);
            const filterColor = color ? color.trim().toLowerCase() : null;
            const inColor = !filterColor || cardColors.includes(filterColor);
            const inSize = !size || ((card.dataset.sizes || "").split(",").map(s=>s.trim()).filter(Boolean)).includes(size);
            const show = inPrice && inColor && inSize;
            card.style.display = show ? "" : "none";
        });
    }

    // Eventos: cambio por lista
    document.querySelectorAll(".filter-price .range-list li").forEach((li) => {
        li.addEventListener("click", () => {
            setTimeout(applyFilter, 0);
        });
    });

    // Eventos: cambio por talla y color
    document.querySelectorAll(".filter-sizes .option").forEach((btn) => {
        btn.addEventListener("click", () => setTimeout(applyFilter, 0));
    });
    document.querySelectorAll(".filter-colors .option.color").forEach((btn) => {
        btn.addEventListener("click", () => setTimeout(applyFilter, 0));
    });

    // Aplicar filtro automáticamente cuando cambien los inputs de precio
    document.querySelectorAll(".filter-price input[type='text']").forEach((input) => {
        input.addEventListener("input", () => {
            setTimeout(applyFilter, 300); // Debounce de 300ms para evitar filtrado excesivo mientras se escribe
        });
    });

    // Aplicar al cargar para asegurar consistencia
    applyFilter();
});


