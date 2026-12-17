// ==========================================
// Construir headers con token
// ==========================================
function getAuthHeaders(contentType = "application/json") {
    const token = localStorage.getItem("token");
    const headers = { "Content-Type": contentType, "accept": "*/*" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return headers;
}

// ==========================================
// PRODUCTOS
// ==========================================
async function obtenerProductos() {
    try {
        const response = await fetch("https://localhost:7110/api/Producto", {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) throw new Error("Error al obtener productos");

        return await response.json();
    } catch (error) {
        console.error("Error al obtener productos:", error);
        return [];
    }
}

async function agregarProducto(data) {
    try {
        const response = await fetch("https://localhost:7110/api/Producto", {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        });

        return response.ok;
    } catch (error) {
        console.error("Error al agregar producto:", error);
        return false;
    }
}

// ==========================================
// CLIENTES
// ==========================================
async function obtenerClientes() {
    try {
        const response = await fetch("https://localhost:7110/api/Cliente", {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) {
            console.error("No se pudieron obtener clientes. Status:", response.status);
            return [];
        }

        return await response.json();
    } catch (error) {
        console.error("Error al obtener clientes:", error);
        return [];
    }
}

// ==========================================
// FACTURAS
// ==========================================
async function crearFactura(facturaDTO) {
    try {
        const response = await fetch("https://localhost:7110/api/Factura", {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(facturaDTO)
        });

        if (!response.ok) {
            const txt = await response.text();
            throw new Error(`Error creando factura: ${response.status} ${txt}`);
        }

        try {
            const json = await response.json();
            return json.idFactura ?? json.id ?? json.facturaId ?? null;
        } catch {
            return true;
        }
    } catch (error) {
        console.error(error);
        return null;
    }
}

async function crearDetallesFactura(detallesDTO) {
    try {
        const response = await fetch("https://localhost:7110/api/Factura/crear-detalles", {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(detallesDTO)
        });

        if (!response.ok) {
            const txt = await response.text();
            throw new Error(`Error creando detalles: ${response.status} ${txt}`);
        }

        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

// ==========================================
// MODAL: AGREGAR PRODUCTO
// ==========================================
function abrirModalAgregar() {
    const anterior = document.getElementById("modal-add-producto");
    if (anterior) anterior.remove();

    const overlay = document.createElement("div");
    overlay.id = "modal-add-producto";
    overlay.classList.add("modal-overlay");

    overlay.innerHTML = `
        <div class="modal-container">
            <h2 class="modal-title">Agregar Nuevo Producto</h2>
            <div class="modal-body">
                <label class="modal-label">Descripción:</label>
                <input type="text" id="inp-descripcion" class="modal-input" placeholder="Nombre del producto">

                <label class="modal-label">Descripción larga:</label>
                <textarea id="inp-descripcionLarga" class="modal-textarea" placeholder="Descripción completa"></textarea>

                <label class="modal-label">Precio:</label>
                <input type="number" id="inp-precio" class="modal-input" min="0" placeholder="Precio">
            </div>

            <div class="modal-actions">
                <button id="btn-confirmar" class="btn-confirmar">Agregar</button>
                <button id="btn-cerrar" class="btn-cerrar">Cancelar</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("btn-cerrar").onclick = () => overlay.remove();

    document.getElementById("btn-confirmar").onclick = async () => {
        const descripcion = document.getElementById("inp-descripcion").value.trim();
        const descripcionLarga = document.getElementById("inp-descripcionLarga").value.trim();
        const precio = parseFloat(document.getElementById("inp-precio").value);

        if (!descripcion || !descripcionLarga || isNaN(precio)) {
            alert("⚠ Complete todos los campos");
            return;
        }

        const data = { descripcion, descripcionLarga, precio };
        const ok = await agregarProducto(data);

        if (ok) {
            alert("✅ Producto agregado correctamente");
            overlay.remove();
            renderProductos();
        } else {
            alert("❌ Error al agregar el producto");
        }
    };
}

// ==========================================
// MODAL: VENTA / CARRITO
// ==========================================
async function abrirModalVenta() {
    const anterior = document.getElementById("modal-venta");
    if (anterior) anterior.remove();

    const clientes = await obtenerClientes();
    const productos = await obtenerProductos();

    const modal = document.createElement("div");
    modal.id = "modal-venta";
    modal.classList.add("modal-overlayP");

    modal.innerHTML = `
        <div class="modal venta-modal">
            <div class="venta-left">
                <h2>Crear Venta / Factura</h2>

                <label>Cliente:</label>
                <select id="sel-cliente">
                    <option value="">-- Seleccionar cliente --</option>
                </select>

                <label>Tipo de pago:</label>
                <select id="sel-tipo-pago">
                    <option value="1">Efectivo</option>
                    <option value="2">Tarjeta</option>
                </select>

                <hr>
                <div id="productos-container"></div>

                <div class="venta-actions">
                    <button id="btn-add-line" class="btn-primario">Agregar producto</button>
                    <button id="btn-aceptar" class="btn-primario">Aceptar</button>
                    <button id="btn-cancel" class="btn-secundario">Cancelar</button>
                </div>
            </div>

            <div class="venta-right">
                <h3>Resumen</h3>
                <div id="resumen-list"></div>
                <hr>
                <p><strong>Total:</strong> $<span id="resumen-total">0</span></p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // ==========================
    // Cargar clientes en select
    // ==========================
    const selCliente = document.getElementById("sel-cliente");
    clientes.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.idCliente;
        opt.textContent = `${c.dni} | ${c.nombre} ${c.apellido}`;
        selCliente.appendChild(opt);
    });

    const productosContainer = document.getElementById("productos-container");
    const resumenList = document.getElementById("resumen-list");
    const resumenTotalEl = document.getElementById("resumen-total");

    // ==========================
    // Crear línea de producto
    // ==========================
    function crearLineaProducto(prefill = null) {
        const row = document.createElement("div");
        row.className = "venta-line";

        const select = document.createElement("select");
        select.className = "sel-producto";
        const emptyOpt = document.createElement("option");
        emptyOpt.value = "";
        emptyOpt.textContent = "-- Producto --";
        select.appendChild(emptyOpt);

        productos.forEach(p => {
            const opt = document.createElement("option");
            opt.value = p.idProducto ?? p.id ?? p.productoId;
            opt.textContent = `${p.descripcion} - $${p.precio}`;
            opt.dataset.precio = p.precio;
            select.appendChild(opt);
        });

        const qty = document.createElement("input");
        qty.type = "number";
        qty.min = "1";
        qty.value = prefill?.cantidad ?? 1;
        qty.className = "inp-cantidad";

        const subtotal = document.createElement("div");
        subtotal.className = "line-subtotal";
        subtotal.textContent = "$0";

        const btnQuitar = document.createElement("button");
        btnQuitar.type = "button";
        btnQuitar.className = "btn-quitar";
        btnQuitar.textContent = "Eliminar";

        row.appendChild(select);
        row.appendChild(qty);
        row.appendChild(subtotal);
        row.appendChild(btnQuitar);

        // ============================
        // VALIDACIÓN Y ACTUALIZACIÓN
        // ============================
        function actualizarLinea() {
            let cantidad = parseInt(qty.value) || 1;
            if (cantidad < 1) {
                cantidad = 1;
                qty.value = cantidad;
            }

            const selectedOpt = select.selectedOptions[0];
            const precio = selectedOpt?.dataset?.precio ? parseFloat(selectedOpt.dataset.precio) : 0;
            subtotal.textContent = `$${precio * cantidad}`;
            actualizarResumen();
        }

        select.addEventListener("change", actualizarLinea);
        qty.addEventListener("input", actualizarLinea);
        qty.addEventListener("blur", actualizarLinea);
        btnQuitar.addEventListener("click", () => {
            row.remove();
            actualizarResumen();
        });

        productosContainer.appendChild(row);

        if (prefill?.idProducto) {
            const optToSelect = Array.from(select.options).find(o => o.value == prefill.idProducto);
            if (optToSelect) optToSelect.selected = true;
            actualizarLinea();
        }
    }

    // ==========================
    // Actualizar resumen total
    // ==========================
    function actualizarResumen() {
        resumenList.innerHTML = "";
        let total = 0;

        const lineas = Array.from(document.querySelectorAll("#productos-container .venta-line"));
        lineas.forEach(line => {
            const sel = line.querySelector(".sel-producto");
            const qty = parseInt(line.querySelector(".inp-cantidad").value) || 0;
            const opt = sel.selectedOptions[0];
            if (!opt || !opt.value) return;
            const precio = parseFloat(opt.dataset.precio || 0);
            const sub = precio * qty;
            total += sub;

            const item = document.createElement("div");
            item.className = "res-item";
            item.textContent = `${opt.textContent.split(" - $")[0]} x ${qty} = $${sub}`;
            resumenList.appendChild(item);
        });

        resumenTotalEl.textContent = total;
    }

    // ==========================
    // Eventos botones
    // ==========================
    crearLineaProducto();

    document.getElementById("btn-add-line").addEventListener("click", () => crearLineaProducto());
    document.getElementById("btn-cancel").addEventListener("click", () => modal.remove());

    document.getElementById("btn-aceptar").addEventListener("click", async () => {
        const clienteId = selCliente.value;
        const tipoPago = parseInt(document.getElementById("sel-tipo-pago").value) || 1;

        if (!clienteId) { alert("Seleccione un cliente."); return; }

        const lineas = Array.from(document.querySelectorAll("#productos-container .venta-line"));
        const detalles = [];

        for (const line of lineas) {
            const sel = line.querySelector(".sel-producto");
            let qty = parseInt(line.querySelector(".inp-cantidad").value) || 1;
            if (qty < 1) qty = 1;
            const opt = sel.selectedOptions[0];
            if (!opt || !opt.value) continue;
            const idProducto = parseInt(opt.value);
            const precioUnitario = parseFloat(opt.dataset.precio || 0);
            detalles.push({ idProducto, cantidad: qty, precioUnitario });
        }

        if (detalles.length === 0) { alert("Agregue al menos un producto con cantidad mayor a 0."); return; }

        const total = detalles.reduce((s, d) => s + (d.cantidad * d.precioUnitario), 0);
        const numeroFactura = `F-TEMP-${Date.now()}`;

        const facturaDTO = { numeroFactura, idCliente: parseInt(clienteId), idTipoPago: tipoPago, total };
        const facturaIdResult = await crearFactura(facturaDTO);

        if (!facturaIdResult) { alert("Error al crear la factura. Revisa la consola."); return; }

        const detallesPayload = { detalles: detalles.map(d => ({ idProducto: d.idProducto, cantidad: d.cantidad, precioUnitario: d.precioUnitario })) };
        const okDetalles = await crearDetallesFactura(detallesPayload);

        if (!okDetalles) { alert("Factura creada pero no se pudieron crear los detalles. Revisa la consola."); return; }

        alert("✅ Factura y detalles creados con éxito!");
        modal.remove();
        renderProductos();
    });

    productosContainer.addEventListener("input", actualizarResumen);
    productosContainer.addEventListener("change", actualizarResumen);
    actualizarResumen();
}


// ==========================================
// RENDER PRODUCTOS EN <main>
// ==========================================
async function renderProductos() {
    const main = document.getElementById("main-content");
    main.innerHTML = `
        <div class="productos-top-bar">
            <button id="btn-agregar" class="btn-primario">Agregar</button>
            <button id="btn-carrito" class="btn-secundario">🛒</button>
        </div>
    `;

    const grid = document.createElement("div");
    grid.classList.add("productos-grid");

    const productos = await obtenerProductos();
    productos.forEach(prod => {
        const card = document.createElement("div");
        card.classList.add("producto-card");
        card.innerHTML = `
            <h3>${prod.descripcion}</h3>
            <p>${prod.descripcionLarga}</p>
            <p><strong>Precio:</strong> $${prod.precio}</p>
            <p><strong>Estado:</strong> ${prod.estado}</p>
        `;
        grid.appendChild(card);
    });

    main.appendChild(grid);

    document.getElementById("btn-agregar").addEventListener("click", abrirModalAgregar);
    document.getElementById("btn-carrito").addEventListener("click", abrirModalVenta);
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const btnProductos = document.querySelector('button[data-section="productos"]');
    if (btnProductos) btnProductos.addEventListener("click", renderProductos);
});
