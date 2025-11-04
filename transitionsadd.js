// Micro animaciones y transiciones sin cambiar la paleta
document.addEventListener("DOMContentLoaded", () => {
    // 1) Efecto de presión en botones (clic)
    function addPressEffect(root) {
        root.addEventListener("mousedown", (e) => {
            const el = e.target.closest("button, .add-to-cart, .option");
            if (!el) return;
            el.style.transition = "transform 120ms ease, box-shadow 120ms ease";
            el.style.transform = "scale(0.98)";
        });
        const reset = (e) => {
            const el = e.target.closest && e.target.closest("button, .add-to-cart, .option");
            if (!el) return;
            el.style.transform = "";
        };
        root.addEventListener("mouseup", reset, true);
        root.addEventListener("mouseleave", reset, true);
    }
    addPressEffect(document);

    // 2) Pulso rápido cuando se selecciona una opción
    document.body.addEventListener("click", (e) => {
        const opt = e.target.closest(".option");
        if (!opt) return;
        opt.animate(
            [ { transform: "scale(0.96)" }, { transform: "scale(1)" } ],
            { duration: 140, easing: "ease-out" }
        );
    });

    // 3) Transiciones del lightbox de specs (apertura/cierre)
    const overlay = document.querySelector(".specs-overlay");
    if (overlay) {
        const modal = overlay.querySelector(".specs-modal");
        const addBtn = overlay.querySelector(".specs-add");
        const doneBtn = overlay.querySelector(".specs-done");
        // Toast flotante independiente (no dentro del cuadro de filtros)
        let toast = overlay.querySelector('.specs-floating-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'specs-floating-toast';
            overlay.insertBefore(toast, overlay.firstChild); // como hermano del modal, arriba
        }

        function showToast(message) {
            if (!toast) return;
            toast.textContent = message;
            toast.classList.add('show');
            const timer = setTimeout(() => {
                toast.classList.remove('show');
                clearTimeout(timer);
            }, 7000);
        }
        const animateIn = () => {
            overlay.style.opacity = "0";
            overlay.style.transition = "opacity 180ms ease";
            overlay.offsetHeight; // reflow
            overlay.style.opacity = "1";

            if (modal) {
                modal.style.transform = "translateY(10px) scale(0.98)";
                modal.style.opacity = "0.96";
                modal.style.transition = "transform 200ms ease, opacity 200ms ease";
                requestAnimationFrame(() => {
                    modal.style.transform = "translateY(0) scale(1)";
                    modal.style.opacity = "1";
                });
            }
        };
        const animateOut = () => {
            overlay.style.transition = "opacity 160ms ease";
            overlay.style.opacity = "0";
            if (modal) {
                modal.style.transition = "transform 160ms ease, opacity 160ms ease";
                modal.style.transform = "translateY(8px) scale(0.985)";
                modal.style.opacity = "0.92";
            }
            setTimeout(() => {
                // limpiar estilos temporales al terminar
                overlay.style.opacity = "";
                if (modal) {
                    modal.style.transform = "";
                    modal.style.opacity = "";
                    modal.style.transition = "";
                }
            }, 170);
        };

        // Observar cambios de clase (open/close)
        const mo = new MutationObserver(() => {
            if (overlay.classList.contains("open")) {
                animateIn();
            } else {
                animateOut();
            }
        });
        mo.observe(overlay, { attributes: true, attributeFilter: ["class"] });

        // Cerrar con tecla ESC
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && overlay.classList.contains("open")) {
                const closeBtn = overlay.querySelector(".specs-close, .specs-done");
                if (closeBtn) closeBtn.dispatchEvent(new Event("click", { bubbles: true }));
            }
        });

        // Efectos específicos para botones Agregar/Listo
        function pulseButton(btn) {
            if (!btn) return;
            btn.animate([
                { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,0,0,0)' },
                { transform: 'scale(0.98)', boxShadow: '0 6px 18px rgba(0,0,0,0.08)' },
                { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,0,0,0)' }
            ], { duration: 220, easing: 'ease-out' });
        }

        if (addBtn) {
            addBtn.addEventListener('click', () => {
                pulseButton(addBtn);
                showToast('Producto agregado al carrito. Para añadir la misma referencia en otra talla o color, elige las opciones y presiona “Agregar”. Si ya terminaste con esta referencia, presiona “Listo”.');
            });
        }
        if (doneBtn) {
            doneBtn.addEventListener('click', () => pulseButton(doneBtn));
        }
    }
});


