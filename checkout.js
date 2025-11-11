document.addEventListener("DOMContentLoaded", () => {
    // Crear overlay y modal de checkout
    const overlay = document.createElement("div");
    overlay.className = "checkout-overlay";
    overlay.innerHTML = `
      <div class="checkout-modal" role="dialog" aria-modal="true" aria-label="Datos de envío y pago">
        <div class="checkout-header">
          <h3>Datos de envío y pago</h3>
          <button class="checkout-close" aria-label="Cerrar">×</button>
        </div>
        <form class="checkout-form">
          <div class="form-row">
            <div class="form-field">
              <label>Nombre</label>
              <input type="text" name="firstName" required>
            </div>
            <div class="form-field">
              <label>Apellido</label>
              <input type="text" name="lastName" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-field">
              <label>Correo</label>
              <input type="email" name="email" required>
            </div>
            <div class="form-field">
              <label>Teléfono</label>
              <input type="tel" name="phone" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-field">
              <label>Ciudad</label>
              <input type="text" name="city" required>
            </div>
            <div class="form-field">
              <label>Dirección</label>
              <input type="text" name="address" required>
            </div>
          </div>
          <div class="form-field">
            <label>Método de pago</label>
            <div class="payment-methods">
              <label class="payment-option">
                <input type="radio" name="payment" checked disabled>
                <span>Pago contra entrega</span>
              </label>
            </div>
          </div>
          <div class="checkout-actions">
            <button type="button" class="btn-secondary checkout-cancel">Cancelar</button>
            <button type="submit" class="btn-primary">Confirmar pedido</button>
          </div>
        </form>
      </div>`;

    document.body.appendChild(overlay);

    const ITEMS_KEY = "cartItems";
    const COUNT_KEY = "cartCount";

    function readCartItems() {
      try {
        const raw = localStorage.getItem(ITEMS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (_) {
        return [];
      }
    }

    function formatCOP(value) {
      return "COP $" + Number(value || 0)
        .toFixed(0)
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function getColorLabel(color) {
      if (!color) return "N/A";
      const normalized = color.trim().toLowerCase();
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
      return map[normalized] || color;
    }

    function buildEmailHtml({ orderId, customer, items, paymentMethod, total }) {
      const rows = items
        .map(
          (item) => `
            <tr>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${item.name || ""}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${item.ref || "-"}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${item.size || "-"}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;">${getColorLabel(item.color)}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:center;">${item.qty || 1}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right;">${formatCOP(item.price || 0)}</td>
              <td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right;">${formatCOP((item.price || 0) * (item.qty || 1))}</td>
            </tr>`
        )
        .join("");

      return `
        <div style="font-family:system-ui,Arial,sans-serif;font-size:14px;color:#1f2937;background-color:#f5f5f5;padding:16px;">
          <div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #e5e7eb;">
            <div style="padding:16px 20px;border-bottom:4px solid #795548;">
              <h2 style="margin:0;font-size:20px;">Nuevo pedido confirmado</h2>
              <p style="margin:4px 0 0;font-size:13px;color:#6b7280;">Pedido #${orderId}</p>
            </div>
            <div style="padding:20px;">
              <h3 style="margin:0 0 12px;font-size:16px;color:#111827;">Datos del cliente</h3>
              <p style="margin:0 0 4px;"><strong>Nombre:</strong> ${customer.name}</p>
              <p style="margin:0 0 4px;"><strong>Correo:</strong> ${customer.email}</p>
              <p style="margin:0 0 4px;"><strong>Teléfono:</strong> ${customer.phone}</p>
              <p style="margin:0 0 4px;"><strong>Ciudad:</strong> ${customer.city}</p>
              <p style="margin:0 0 12px;"><strong>Dirección:</strong> ${customer.address}</p>

              <h3 style="margin:16px 0 12px;font-size:16px;color:#111827;">Detalles del pedido</h3>
              <p style="margin:0 0 12px;"><strong>Método de pago:</strong> ${paymentMethod}</p>
              <table style="width:100%;border-collapse:collapse;font-size:13px;">
                <thead>
                  <tr style="background:#f9fafb;">
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:left;">Producto</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:left;">Referencia</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:left;">Talla</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:left;">Color</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:center;">Cantidad</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:right;">Precio</th>
                    <th style="padding:8px;border-bottom:2px solid #d1d5db;text-align:right;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows || `<tr><td colspan="7" style="padding:12px;text-align:center;color:#6b7280;">Sin productos</td></tr>`}
                </tbody>
              </table>
              <div style="margin-top:20px;text-align:right;">
                <p style="margin:0;font-size:15px;"><strong>Total del pedido:</strong> ${formatCOP(total)}</p>
              </div>
            </div>
          </div>
        </div>`;
    }

    function showFeedback(type, message) {
      const existing = document.querySelector(".checkout-feedback");
      if (existing) existing.remove();
      const banner = document.createElement("div");
      banner.className = `checkout-feedback ${type}`;
      banner.setAttribute("role", "status");
      banner.style.cssText = [
        "position:fixed",
        "top:24px",
        "left:50%",
        "transform:translateX(-50%)",
        "display:flex",
        "align-items:center",
        "gap:10px",
        "padding:14px 22px",
        "border-radius:14px",
        "box-shadow:0 22px 48px rgba(139,69,19,0.28)",
        "font-family:'Poppins', Arial, sans-serif",
        "font-size:15px",
        "font-weight:600",
        "letter-spacing:0.3px",
        "z-index:1400"
      ].join(";");

      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");

      if (type === "success") {
        banner.style.background = "linear-gradient(135deg,#8B4513 0%,#DEB887 100%)";
        banner.style.color = "#ffffff";
        icon.textContent = "🛍️";
      } else {
        banner.style.background = "linear-gradient(135deg,#F97316 0%,#FECBA1 100%)";
        banner.style.color = "#5B1F00";
        icon.textContent = "⚠️";
      }

      const text = document.createElement("span");
      text.textContent = message;

      banner.appendChild(icon);
      banner.appendChild(text);
      document.body.appendChild(banner);
      setTimeout(() => {
        banner.remove();
      }, 5000);
    }

    function resetCartState() {
      localStorage.removeItem(ITEMS_KEY);
      localStorage.setItem(COUNT_KEY, "0");
      document.querySelectorAll(".cart-count").forEach((badge) => {
        badge.textContent = "0";
      });
      const itemsContainer = document.querySelector(".cart-items");
      if (itemsContainer) {
        itemsContainer.innerHTML = `<p class="empty-cart-message">Tu carrito está vacío.</p>`;
      }
      const subtotalEl = document.querySelector(".cart-summary .summary-row:nth-child(2) .summary-value");
      const totalEl = document.querySelector(".cart-summary .summary-row.total .summary-value");
      if (subtotalEl) subtotalEl.textContent = formatCOP(0);
      if (totalEl) totalEl.textContent = formatCOP(0);
      const checkoutBtn = document.querySelector(".checkout-btn");
      if (checkoutBtn) checkoutBtn.disabled = true;
    }

    function open() {
      overlay.classList.add("open");
    }
    function close() {
      overlay.classList.remove("open");
    }

    overlay.querySelector(".checkout-close").addEventListener("click", close);
    overlay.querySelector(".checkout-cancel").addEventListener("click", close);

    overlay.querySelector(".checkout-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const submitBtn = form.querySelector(".btn-primary");
      const originalText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Procesando...";
      }

      const data = new FormData(form);
      const firstName = data.get("firstName") || "";
      const lastName = data.get("lastName") || "";
      const email = data.get("email") || "";
      const phone = data.get("phone") || "";
      const city = data.get("city") || "";
      const address = data.get("address") || "";
      const paymentMethod = data.get("payment") || "Pago contra entrega";

      const items = readCartItems();
      if (!items.length) {
        showFeedback("error", "Tu carrito está vacío.");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        return;
      }

      const total = items.reduce((sum, it) => sum + ((it.price || 0) * (it.qty || 1)), 0);
      const orderId = `PED-${Date.now().toString().slice(-6)}`;
      const customer = {
        name: `${firstName} ${lastName}`.trim(),
        email,
        phone,
        city,
        address,
      };
      const htmlBody = buildEmailHtml({
        orderId,
        customer,
        items,
        paymentMethod,
        total,
      });

      try {
        close();
        if (typeof window.sendOrderEmail === "function") {
          await window.sendOrderEmail(htmlBody, email);
        }
        resetCartState();
        showFeedback("success", "Pedido confirmado. Te contactaremos muy pronto.");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 3200);
      } catch (error) {
        console.error("Error enviando correo", error);
        showFeedback("error", "No pudimos enviar el correo. Intenta nuevamente en unos segundos.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText || "Confirmar pedido";
        }
      }
    });

    // Abrir modal al hacer click en el botón de checkout
    document.body.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest(".checkout-btn");
      if (btn && !btn.disabled) {
        e.preventDefault();
        open();
      }
    });
});


