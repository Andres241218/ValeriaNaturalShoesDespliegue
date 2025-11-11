function carrusel(trackSelector, {
    cardWidth = 260,
    gap = 30,
    speed = 0.8
} = {}) {
    const track = document.querySelector(trackSelector);
    if (!track) return;

    const container = track.parentElement;
    if (container) {
        container.style.overflow = "hidden";
        container.style.boxSizing = "border-box";
    }

    const originalTemplate = track.innerHTML;
    let cycleWidth = 0;
    let rafId = null;

    function styleTrack() {
        Object.assign(track.style, {
            display: "flex",
            flexWrap: "nowrap",
            alignItems: "stretch",
            justifyContent: "flex-start",
            gap: `${gap}px`,
            overflow: "hidden",
            scrollBehavior: "auto",
            scrollSnapType: "none"
        });
    }

    function styleCard(card) {
        if (!card) return;
        card.style.flex = `0 0 ${cardWidth}px`;
        card.style.boxSizing = "border-box";
    }

    function buildTrack() {
        track.innerHTML = originalTemplate;
        const originalCards = Array.from(track.children);
        if (!originalCards.length) {
            cycleWidth = 0;
            return;
        }

        originalCards.forEach(styleCard);

        // Medir ancho original (1 ciclo)
        track.scrollLeft = 0;
        const originalWidth = track.scrollWidth;
        if (!originalWidth) {
            cycleWidth = 0;
            return;
        }

        // Clonar hasta cubrir al menos 3 ciclos completos para suavizar
        while (track.scrollWidth < originalWidth * 3) {
            originalCards.forEach((card) => {
                const clone = card.cloneNode(true);
                styleCard(clone);
                track.appendChild(clone);
            });
        }

        cycleWidth = originalWidth;
    }

    function stop() {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function tick() {
        if (!cycleWidth) {
            rafId = null;
            return;
        }
        track.scrollLeft += speed;
        if (track.scrollLeft >= cycleWidth) {
            track.scrollLeft -= cycleWidth;
        }
        rafId = requestAnimationFrame(tick);
    }

    function start() {
        if (!rafId) {
            rafId = requestAnimationFrame(tick);
        }
    }

    function refresh() {
        stop();
        styleTrack();
        buildTrack();
        track.scrollLeft = 0;
        start();
    }

    refresh();

    track.addEventListener("mouseenter", stop);
    track.addEventListener("mouseleave", start);

    window.addEventListener("resize", () => {
        refresh();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const sharedOptions = { cardWidth: 260, gap: 30, speed: 0.8 };
    carrusel(".best-sellers-grid", sharedOptions);
    carrusel(".reviews-grid", sharedOptions);
});

