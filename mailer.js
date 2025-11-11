(() => {
  const ENDPOINT =
    "https://script.google.com/macros/s/AKfycbzmXOy-m2YODuWIwLdEVbfBTZz_wEOqSkCJqPZhPRBZiJS-fsL_ySAQwgl-Gk4nUCvt/exec";

  async function sendOrderEmail(payloadHtml, customerEmail) {
    if (!payloadHtml) {
      throw new Error("El cuerpo del correo está vacío");
    }

    const payload = JSON.stringify({
      body: payloadHtml,
      customerEmail: customerEmail || "",
    });

    const response = await fetch(ENDPOINT, {
      method: "POST",
      body: payload,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(text || "Fallo enviando correo");
    }

    return response.json().catch(() => ({}));
  }

  window.sendOrderEmail = sendOrderEmail;
})();


