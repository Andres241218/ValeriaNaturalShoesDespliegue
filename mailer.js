// Envío de pedidos por email (silencioso para el cliente)
(function () {
    // CONFIGURACIÓN: Reemplaza con tus datos de EmailJS y correo de vendedor
    var PUBLIC_KEY = "YOUR_PUBLIC_KEY";         // ej: "XxXXXXx_xxxxx"
    var SERVICE_ID = "YOUR_SERVICE_ID";         // ej: "service_abc123"
    var TEMPLATE_ID = "YOUR_TEMPLATE_ID";       // ej: "template_xyz789"
    var SELLER_EMAIL = "tucorreo@dominio.com";  // correo del vendedor

    function ensureEmailJs() {
        if (!window.emailjs) return false;
        try {
            window.emailjs.init(PUBLIC_KEY);
            return true;
        } catch (_) {
            return false;
        }
    }

    function formatCurrency(cop) {
        try {
            return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(cop);
        } catch (_) {
            return `COP $${cop}`;
        }
    }

    function itemsToText(items) {
        if (!Array.isArray(items) || items.length === 0) return "(Sin items)";
        return items.map(function (it, idx) {
            var name = it.name || it.productName || "Producto";
            var ref = it.ref || it.reference || "";
            var qty = it.qty || 1;
            var color = it.color || "";
            var size = it.size || "";
            var price = it.price || 0;
            var line = (idx + 1) + ". " + name;
            if (ref) line += " (" + ref + ")";
            if (color) line += " | Color: " + color;
            if (size) line += " | Talla: " + size;
            line += " | Cant: " + qty + " | Precio: " + formatCurrency(price);
            return line;
        }).join("\n");
    }

    function buildTemplateParams(order) {
        var firstName = order.firstName || "";
        var lastName = order.lastName || "";
        var email = order.email || "";
        var phone = order.phone || "";
        var city = order.city || "";
        var address = order.address || "";
        var payment = order.paymentMethod || "Pago contra entrega";
        var items = Array.isArray(order.items) ? order.items : [];
        var total = order.total || 0;

        return {
            to_email: SELLER_EMAIL,
            subject: "Nuevo pedido - Valeria Natura Shoes",
            customer_name: (firstName + " " + lastName).trim(),
            customer_email: email,
            customer_phone: phone,
            customer_city: city,
            customer_address: address,
            payment_method: payment,
            items_text: itemsToText(items),
            total_text: formatCurrency(total)
        };
    }

    window.sendOrderEmail = function sendOrderEmail(order) {
        try {
            if (!ensureEmailJs()) return Promise.resolve(false);
            var params = buildTemplateParams(order || {});
            return window.emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
                .then(function () { return true; })
                .catch(function () { return false; });
        } catch (_) {
            return Promise.resolve(false);
        }
    };
})();


