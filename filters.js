document.addEventListener("DOMContentLoaded", () => {
    // Manejo de filtros de talla
    document.querySelectorAll(".filter-sizes .option").forEach((btn) => {
        btn.addEventListener("click", () => {
            // Toggle: si ya está seleccionado, deseleccionar; si no, seleccionar solo este
            const isSelected = btn.classList.contains("selected");
            document.querySelectorAll(".filter-sizes .option").forEach((b) => {
                b.classList.remove("selected");
            });
            if (!isSelected) {
                btn.classList.add("selected");
            }
        });
    });

    // Manejo de filtros de color
    document.querySelectorAll(".filter-colors .option.color").forEach((btn) => {
        btn.addEventListener("click", () => {
            const isSelected = btn.classList.contains("selected");
            document.querySelectorAll(".filter-colors .option.color").forEach((b) => {
                b.classList.remove("selected");
            });
            if (!isSelected) {
                btn.classList.add("selected");
            }
        });
    });

    // Manejo de rangos de precio (los items de la lista)
    document.querySelectorAll(".filter-price .range-list li").forEach((li) => {
        li.addEventListener("click", () => {
            const isSelected = li.classList.contains("selected");
            document.querySelectorAll(".filter-price .range-list li").forEach((l) => {
                l.classList.remove("selected");
            });
            if (!isSelected) {
                li.classList.add("selected");
                // Limpiar inputs si se selecciona un rango predefinido
                const inputs = document.querySelectorAll(".filter-price input[type='text']");
                inputs.forEach((inp) => (inp.value = ""));
            }
        });
    });

    // Limpiar selección de rango predefinido cuando se escribe en inputs personalizados
    document.querySelectorAll(".filter-price input[type='text']").forEach((input) => {
        input.addEventListener("input", () => {
            document.querySelectorAll(".filter-price .range-list li").forEach((li) => {
                li.classList.remove("selected");
            });
        });
    });
});

