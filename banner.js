document.addEventListener("DOMContentLoaded", () => {
    const banner = document.querySelector(".top-banner");
    const bannerText = banner ? banner.querySelector("p") : null;
    if (!banner || !bannerText) return;

    const messages = [
        '<i class="fas fa-truck" style="color:#60a5fa;"></i> ENVIOS A TODA COLOMBIA <i class="fas fa-truck" style="color:#60a5fa;"></i>',
        '<i class="fas fa-tags" style="color:#f59e0b;"></i> Comprando dos pares ahorra más <i class="fas fa-tags" style="color:#f59e0b;"></i>',
        '<i class="fas fa-users" style="color:#34d399;"></i> +1,000 clientes satisfechos <i class="fas fa-users" style="color:#34d399;"></i>',
    ];

    let index = 0;
    bannerText.classList.add("banner-message");

    function showMessage() {
        bannerText.classList.remove("is-visible");
        bannerText.style.opacity = "0";

        requestAnimationFrame(() => {
            bannerText.innerHTML = messages[index % messages.length];
            requestAnimationFrame(() => {
                bannerText.classList.add("is-visible");
            });
        });

        index += 1;
    }

    showMessage();
    setInterval(showMessage, 3500);
});


