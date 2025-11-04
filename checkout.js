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

    function open() {
      overlay.classList.add("open");
    }
    function close() {
      overlay.classList.remove("open");
    }

    overlay.querySelector(".checkout-close").addEventListener("click", close);
    overlay.querySelector(".checkout-cancel").addEventListener("click", close);

    overlay.querySelector(".checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      // Obtener datos del formulario
      const form = e.currentTarget;
      const data = new FormData(form);
      const firstName = data.get("firstName") || "";
      const lastName = data.get("lastName") || "";
      const email = data.get("email") || "";
      const phone = data.get("phone") || "";
      const city = data.get("city") || "";
      const address = data.get("address") || "";
      const paymentMethod = data.get("payment") || "Pago contra entrega";

      // Obtener items del carrito
      const ITEMS_KEY = "cartItems";
      let items = [];
      try {
        const raw = localStorage.getItem(ITEMS_KEY);
        items = raw ? JSON.parse(raw) : [];
      } catch (_) {
        items = [];
      }

      // Calcular total
      const total = items.reduce((sum, it) => sum + ((it.price || 0) * (it.qty || 1)), 0);

      // Enviar correo al vendedor de forma silenciosa (no muestra nada al cliente)
      if (typeof window.sendOrderEmail === "function") {
        try {
          window.sendOrderEmail({
            firstName,
            lastName,
            email,
            phone,
            city,
            address,
            paymentMethod,
            items,
            total
          });
        } catch (_) {}
      }

      // Cerrar modal
      close();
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


