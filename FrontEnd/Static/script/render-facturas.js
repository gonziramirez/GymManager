// ==========================================
// UTIL: Construir headers con token
// ==========================================
function getAuthHeaders(contentType = "application/json") {
    const token = localStorage.getItem("token");
    const headers = { "Content-Type": contentType, "accept": "*/*" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return headers;
}

// ==========================================
// EVENTO INICIAL: NAV
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("nav button[data-section]");
    const main = document.getElementById("main-content");

    buttons.forEach(btn => {
        btn.addEventListener("click", async () => {
            const section = btn.getAttribute("data-section");

            if (section === "facturas") {
                await cargarFacturas();
            }
        });
    });

    // ==========================================
    // FUNCION: CARGAR FACTURAS
    // ==========================================
    async function cargarFacturas() {
        main.innerHTML = "<h2>Cargando facturas...</h2>";

        try {
            const response = await fetch("https://localhost:7110/api/Factura/con-detalles", {
                method: "GET",
                headers: getAuthHeaders()
            });

            if (!response.ok) throw new Error(`Error al obtener las facturas: ${response.status}`);

            const facturas = await response.json();
            renderizarFacturas(facturas);

        } catch (error) {
            main.innerHTML = `<p style="color:red;">Error al cargar facturas. Revise la consola.</p>`;
            console.error(error);
        }
    }

    // ==========================================
    // FUNCION: RENDERIZAR FACTURAS
    // ==========================================
    function renderizarFacturas(facturas) {
        main.innerHTML = `
            <h2>Listado de Facturas</h2>
            <div class="facturas-grid"></div>
        `;

        const grid = document.querySelector(".facturas-grid");

        if (!facturas || facturas.length === 0) {
            grid.innerHTML = "<p>No hay facturas registradas.</p>";
            return;
        }

        facturas.forEach(f => {
            const card = document.createElement("div");
            card.classList.add("factura-card");

            card.innerHTML = `
                <h3>${f.numeroFactura}</h3>
                <p><strong>ID:</strong> ${f.idFactura}</p>
                <p><strong>Cliente:</strong> ${f.clienteNombreCompleto}</p>
                <p><strong>Total:</strong> $${f.total}</p>
            `;

            grid.appendChild(card);
        });
    }
});

