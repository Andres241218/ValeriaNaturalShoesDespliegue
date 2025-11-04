document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".reviews-section");
    if (!section) return;

    const track = section.querySelector(".reviews-grid");
    const btnLeft = section.querySelector(".carousel-arrow.left");
    const btnRight = section.querySelector(".carousel-arrow.right");
    if (!track) return;

    // Convertir el grid en carrusel horizontal sin alterar colores
    track.style.display = "flex";
    track.style.overflow = "hidden";
    track.style.scrollBehavior = "auto";
    track.style.scrollSnapType = "none";

    const cards = Array.from(track.querySelectorAll(".review-card"));
    // Igualar medidas a la sección "más vendidos"
    const CARD_WIDTH = 240; // mismo ancho que usa carrusel de productos
    const GAP = 30;         // misma separación que productos

    function layoutCards() {
        cards.forEach((card, idx) => {
            card.style.flex = `0 0 ${CARD_WIDTH}px`;
            card.style.scrollSnapAlign = "start";
            card.style.marginRight = (idx === cards.length - 1) ? "0px" : `${GAP}px`;
        });
    }

    layoutCards();
    window.addEventListener("resize", layoutCards);

    const getStep = () => Math.round(CARD_WIDTH + GAP);

    // Duplicar contenido para bucle continuo sin cortes
    function ensureLoopBuffer() {
        const minWidth = track.clientWidth * 2; // al menos 2x el ancho visible
        let currentWidth = track.scrollWidth;
        while (currentWidth < minWidth) {
            const cloneNodes = Array.from(track.children).map(n => n.cloneNode(true));
            cloneNodes.forEach(n => track.appendChild(n));
            currentWidth = track.scrollWidth;
        }
        return currentWidth;
    }

    let loopWidth = ensureLoopBuffer();

    // Auto scroll suave en un único sentido
    let speed = 0.5; // píxeles por frame aprox
    let rafId;
    function tick() {
        track.scrollLeft += speed;
        if (track.scrollLeft >= (loopWidth - track.clientWidth)) {
            // envolver de forma imperceptible
            track.scrollLeft -= (loopWidth - getStep());
        }
        rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    // Pausar al pasar el mouse
    track.addEventListener("mouseenter", () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
    });
    track.addEventListener("mouseleave", () => {
        if (!rafId) rafId = requestAnimationFrame(tick);
    });
});


