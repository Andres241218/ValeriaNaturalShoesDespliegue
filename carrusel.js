document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".products-section");
    if (!section) return;

    const grid = section.querySelector(".product-grid");
    const btnLeft = section.querySelector(".carousel-arrow.left");
    const btnRight = section.querySelector(".carousel-arrow right") || section.querySelector(".carousel-arrow.right");
    if (!grid || !btnLeft || !btnRight) return;

    // Convertir el grid en carrusel horizontal sin cambiar colores
    grid.style.display = "flex";
    grid.style.overflow = "hidden";
    grid.style.scrollBehavior = "smooth";
    grid.style.scrollSnapType = "x mandatory";
    grid.style.justifyContent = "flex-start";
    grid.style.flexWrap = "nowrap";

    const CARD_WIDTH = 240;
    const GAP = 30; // coincide con styles.css

    const cards = Array.from(grid.querySelectorAll(".product-card"));
    cards.forEach((card) => {
        card.style.flex = `0 0 ${CARD_WIDTH}px`;
        card.style.scrollSnapAlign = "start";
        card.style.boxSizing = "border-box"; // asegura que padding no rompa el ancho
        card.style.marginRight = "0px";      // evitamos sumar al gap del contenedor
    });
    grid.style.gap = `${GAP}px`;

    function layoutVisibleWidth() {
        const visibleCount = 4; // forzar 4 productos visibles completos
        const targetWidth = (visibleCount * CARD_WIDTH) + ((visibleCount - 1) * GAP);
        grid.style.width = `${targetWidth}px`;
        grid.style.margin = "0 auto";
    }
    layoutVisibleWidth();
    window.addEventListener("resize", layoutVisibleWidth);

    const getStep = () => CARD_WIDTH + GAP;

    function scrollRight() {
        const step = getStep();
        const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 5;
        if (atEnd) {
            grid.scrollLeft = 0;
        } else {
            grid.scrollLeft += step;
        }
    }

    function scrollLeft() {
        const step = getStep();
        const atStart = grid.scrollLeft <= 0;
        if (atStart) {
            grid.scrollLeft = grid.scrollWidth - grid.clientWidth;
        } else {
            grid.scrollLeft -= step;
        }
    }

    btnRight.addEventListener("click", scrollRight);
    btnLeft.addEventListener("click", scrollLeft);
});


