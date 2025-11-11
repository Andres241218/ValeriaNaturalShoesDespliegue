document.addEventListener("DOMContentLoaded", () => {
    const triggers = document.querySelectorAll(".policy-trigger");
    if (!triggers.length) return;

    const POLICY_CONTENT = {
        purchase: {
            title: "Políticas de Compra - Valeria Natural Shoes",
            body: `
                <p>En Valeria Natural Shoes nos comprometemos a ofrecer productos de alta calidad, elaborados con detalle y bajo estrictos estándares de fabricación. A continuación, te presentamos nuestras políticas comerciales, de garantía y derecho al consumidor conforme a la legislación colombiana vigente.</p>

                <h4>1. Visualización de colores</h4>
                <p>Los productos se exhiben con imágenes que buscan representar fielmente sus colores reales. No obstante, debido a que la visualización puede variar según el dispositivo, pantalla o configuración de brillo, Valeria Natural Shoes no se hace responsable por diferencias de tonalidad percibidas. No se aceptarán cambios por discrepancias en la percepción del color.</p>

                <h4>2. Garantía legal</h4>
                <p>Todos nuestros productos cuentan con una garantía legal de 30 días calendario por defectos de fabricación, conforme al Estatuto del Consumidor colombiano.</p>
                <h5>Cobertura de la garantía:</h5>
                <ul>
                    <li>Defectos en la capellada (cuero, sintético, tela o licra).</li>
                    <li>Hebillas, herrajes y accesorios defectuosos.</li>
                    <li>Suelas despegadas, rotas, pegajosas o con daños de fábrica.</li>
                </ul>
                <h5>Exclusiones de la garantía:</h5>
                <ul>
                    <li>Daños por mal uso, contacto con superficies abrasivas, rasgones, quemaduras, humedad excesiva o lavado inapropiado.</li>
                    <li>Deterioro natural por uso prolongado o inadecuado almacenamiento.</li>
                    <li>La garantía no cubre reparaciones ni devoluciones por razones subjetivas como gustos personales o incomodidad por el uso.</li>
                </ul>

                <h4>3. Cambios de producto</h4>
                <p>Se aceptan cambios únicamente bajo las siguientes condiciones:</p>
                <ul>
                    <li>Producto con defecto de fábrica irreparable.</li>
                    <li>Entrega errada en talla, color o referencia.</li>
                    <li>Producto reparado más de una vez por garantía.</li>
                </ul>
                <h5>Requisitos:</h5>
                <ul>
                    <li>El producto debe estar nuevo, sin uso, con sus etiquetas y en su empaque original.</li>
                    <li>Presentar factura de compra.</li>
                    <li>Solicitar el cambio dentro de los ocho (8) días hábiles posteriores a la fecha de compra.</li>
                </ul>
                <p>No se aceptan cambios por motivos personales como preferencia de estilo, color o modelo.</p>

                <h4>4. Disponibilidad de productos</h4>
                <p>Todos los pedidos están sujetos a disponibilidad. Si un producto está agotado, se contactará al cliente para ofrecer opciones similares o se iniciará proceso de fabricación con un plazo estimado de 6 a 8 días hábiles.</p>

                <h4>5. Derecho de retracto</h4>
                <p>De acuerdo al Artículo 47 del Estatuto del Consumidor, el comprador puede ejercer su derecho de retracto dentro de los cinco (5) días hábiles posteriores a la recepción del producto.</p>
                <h5>Condiciones:</h5>
                <ul>
                    <li>El producto no debe haber sido usado.</li>
                    <li>Debe conservar etiquetas y empaque original.</li>
                    <li>El cliente asumirá los costos de transporte de devolución.</li>
                </ul>
                <p>Una vez recibido el producto en las condiciones mencionadas, el dinero será reembolsado en un máximo de 30 días calendario.</p>
                <p>Para ejercer este derecho, debes notificar a través de nuestro chat en la página web oficial o canales de contacto en redes sociales, manifestando de forma expresa tu intención de desistir del contrato dentro del plazo establecido.</p>

                <h4>6. Cuidado y uso del producto</h4>
                <p>Para conservar adecuadamente los productos de Valeria Natural Shoes:</p>
                <ul>
                    <li>No lavar. Limpiar con un paño suave y húmedo, sin frotar excesivamente.</li>
                    <li>Usar productos certificados para el material correspondiente (cuero, sintético, tela o licra).</li>
                    <li>En caso de humedad, secar a la sombra.</li>
                </ul>
                <p>Evitar:</p>
                <ul>
                    <li>Uso de productos químicos agresivos (límpido, thinner, detergentes).</li>
                    <li>Contacto con superficies ásperas o que puedan causar peladura o desprendimiento del acabado natural.</li>
                </ul>

                <h4>7. Aclaración sobre colores en pantalla</h4>
                <p>Nos esforzamos por mostrar los colores reales de nuestros productos. Sin embargo, las diferencias en dispositivos, tarjetas gráficas o iluminación del entorno pueden alterar la percepción del color. Por ello, Valeria Natural Shoes no garantiza que el color en pantalla coincida exactamente con el producto físico.</p>

                <p>Para más información o para cualquier solicitud, puedes contactarnos a través de nuestras redes sociales oficiales.</p>
            `,
        },
        shipping: {
            title: "Políticas de Envío - Valeria Natural Shoes",
            body: `
                <p>En Valeria Natural Shoes nos comprometemos a ofrecer productos de alta calidad, elaborados con detalle y bajo estrictos estándares de fabricación. A continuación, te presentamos nuestras políticas comerciales, de garantía y derecho al consumidor conforme a la legislación colombiana vigente.</p>

                <h4>1. Visualización de colores</h4>
                <p>Los productos se exhiben con imágenes que buscan representar fielmente sus colores reales. No obstante, debido a que la visualización puede variar según el dispositivo, pantalla o configuración de brillo, Valeria Natural Shoes no se hace responsable por diferencias de tonalidad percibidas. No se aceptarán cambios por discrepancias en la percepción del color.</p>

                <h4>2. Garantía legal</h4>
                <p>Todos nuestros productos cuentan con una garantía legal de 30 días calendario por defectos de fabricación, conforme al Estatuto del Consumidor colombiano.</p>
                <h5>Cobertura de la garantía:</h5>
                <ul>
                    <li>Defectos en la capellada (cuero, sintético, tela o licra).</li>
                    <li>Hebillas, herrajes y accesorios defectuosos.</li>
                    <li>Suelas despegadas, rotas, pegajosas o con daños de fábrica.</li>
                </ul>
                <h5>Exclusiones de la garantía:</h5>
                <ul>
                    <li>Daños por mal uso, contacto con superficies abrasivas, rasgones, quemaduras, humedad excesiva o lavado inapropiado.</li>
                    <li>Deterioro natural por uso prolongado o inadecuado almacenamiento.</li>
                    <li>La garantía no cubre reparaciones ni devoluciones por razones subjetivas como gustos personales o incomodidad por el uso.</li>
                </ul>

                <h4>3. Cambios de producto</h4>
                <p>Se aceptan cambios únicamente bajo las siguientes condiciones:</p>
                <ul>
                    <li>Producto con defecto de fábrica irreparable.</li>
                    <li>Entrega errada en talla, color o referencia.</li>
                    <li>Producto reparado más de una vez por garantía.</li>
                </ul>
                <h5>Requisitos:</h5>
                <ul>
                    <li>El producto debe estar nuevo, sin uso, con sus etiquetas y en su empaque original.</li>
                    <li>Presentar factura de compra.</li>
                    <li>Solicitar el cambio dentro de los ocho (8) días hábiles posteriores a la fecha de compra.</li>
                </ul>
                <p>No se aceptan cambios por motivos personales como preferencia de estilo, color o modelo.</p>

                <h4>4. Disponibilidad de productos</h4>
                <p>Todos los pedidos están sujetos a disponibilidad. Si un producto está agotado, se contactará al cliente para ofrecer opciones similares o se iniciará proceso de fabricación con un plazo estimado de 6 a 8 días hábiles.</p>

                <h4>5. Derecho de retracto</h4>
                <p>De acuerdo al Artículo 47 del Estatuto del Consumidor, el comprador puede ejercer su derecho de retracto dentro de los cinco (5) días hábiles posteriores a la recepción del producto.</p>
                <h5>Condiciones:</h5>
                <ul>
                    <li>El producto no debe haber sido usado.</li>
                    <li>Debe conservar etiquetas y empaque original.</li>
                    <li>El cliente asumirá los costos de transporte de devolución.</li>
                </ul>
                <p>Una vez recibido el producto en las condiciones mencionadas, el dinero será reembolsado en un máximo de 30 días calendario.</p>
                <p>Para ejercer este derecho, debes notificar a través de nuestro chat en la página web oficial o canales de contacto en redes sociales, manifestando de forma expresa tu intención de desistir del contrato dentro del plazo establecido.</p>

                <h4>6. Cuidado y uso del producto</h4>
                <p>Para conservar adecuadamente los productos de Valeria Natural Shoes:</p>
                <ul>
                    <li>No lavar. Limpiar con un paño suave y húmedo, sin frotar excesivamente.</li>
                    <li>Usar productos certificados para el material correspondiente (cuero, sintético, tela o licra).</li>
                    <li>En caso de humedad, secar a la sombra.</li>
                </ul>
                <p>Evitar:</p>
                <ul>
                    <li>Uso de productos químicos agresivos (límpido, thinner, detergentes).</li>
                    <li>Contacto con superficies ásperas o que puedan causar peladura o desprendimiento del acabado natural.</li>
                </ul>

                <h4>7. Aclaración sobre colores en pantalla</h4>
                <p>Nos esforzamos por mostrar los colores reales de nuestros productos. Sin embargo, las diferencias en dispositivos, tarjetas gráficas o iluminación del entorno pueden alterar la percepción del color. Por ello, Valeria Natural Shoes no garantiza que el color en pantalla coincida exactamente con el producto físico.</p>

                <p>Para más información o para cualquier solicitud, puedes contactarnos a través de nuestras redes sociales oficiales.</p>
            `,
        },
    };

    const overlay = document.createElement("div");
    overlay.className = "policy-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
        <div class="policy-modal">
            <header class="policy-header">
                <h3></h3>
                <button class="policy-close" aria-label="Cerrar políticas">&times;</button>
            </header>
            <div class="policy-body">
                <article class="policy-content"></article>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const closeButton = overlay.querySelector(".policy-close");
    const titleEl = overlay.querySelector(".policy-header h3");
    const bodyEl = overlay.querySelector(".policy-content");

    function openModal(event) {
        event.preventDefault();
        const trigger = event.currentTarget;
        const type = trigger.dataset.policy || "purchase";
        const config = POLICY_CONTENT[type];
        if (!config) return;

        titleEl.textContent = config.title;
        bodyEl.innerHTML = config.body;

        overlay.classList.add("open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeModal() {
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    triggers.forEach((trigger) => {
        trigger.addEventListener("click", openModal);
    });

    closeButton.addEventListener("click", closeModal);

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("open")) {
            closeModal();
        }
    });
});

