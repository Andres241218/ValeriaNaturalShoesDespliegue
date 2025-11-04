document.addEventListener("DOMContentLoaded", () => {
    const banner = document.querySelector(".top-banner");
    const bannerText = banner ? banner.querySelector("p") : null;
    if (!banner || !bannerText) return;

    const colors = [
        "#795548", // marrón
        "#FFFFFF", // blanco
    ];

    let index = 0;

    function updateBanner() {
        const color = colors[index % colors.length];
        banner.style.color = color; // Solo cambia el color del texto
        index += 1;
    }

    // Inicializar y rotar cada segundo
    updateBanner();
    setInterval(updateBanner, 1000);
});


