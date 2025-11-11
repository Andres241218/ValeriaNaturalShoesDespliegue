document.addEventListener("DOMContentLoaded", () => {
    const COMPANY_WHATSAPP_KEY = "companyWhatsApp";
    const input = document.getElementById("company-whatsapp");
    const saveBtn = document.querySelector(".save-whatsapp-btn");

    if (!input || !saveBtn) return;

    // Cargar número guardado
    const saved = localStorage.getItem(COMPANY_WHATSAPP_KEY);
    if (saved) {
        input.value = saved;
    }

    // Guardar número
    saveBtn.addEventListener("click", () => {
        const value = (input.value || "").trim();
        if (!value) {
            alert("Por favor, ingresa el número de WhatsApp de la empresa.");
            return;
        }
        localStorage.setItem(COMPANY_WHATSAPP_KEY, value);
        alert("Número de WhatsApp guardado correctamente.");
    });
});



