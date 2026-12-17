const main = document.getElementById("main-content");

document.querySelectorAll("nav button").forEach(btn => {
    btn.addEventListener("click", () => {
        const section = btn.dataset.section;

        if (section === "clientes") {
            cargarClientes();
        }
        else {
            main.innerHTML = `<p style="color:white">Sección: ${section}</p>`;
        }
    });
});


// 🔵 Lógica para cargar clientes desde la API
async function cargarClientes() {
    main.innerHTML = `<p style="color:white; text-align:center;">Cargando clientes...</p>`;

    try {
        const token = localStorage.getItem("token");

        const response = await fetch("https://localhost:7110/api/Cliente", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            throw new Error("Error en la respuesta del servidor (401 o 403)");
        }

        const clientes = await response.json();
        renderizarClientes(clientes);

    } catch (error) {
        main.innerHTML = `
            <p style="color:red; text-align:center;">
                Error al cargar clientes: ${error.message}
            </p>
        `;
    }
}

// Modal para Nuevo Cliente

function crearModalNuevoCliente() {
    return `
        <div id="modal-nuevo" class="modal">
            <div class="modal-content">
                <h2>Nuevo Cliente</h2>

                <label>DNI:</label>
                <input type="text" id="dni">

                <label>Nombre:</label>
                <input type="text" id="nombre">

                <label>Apellido:</label>
                <input type="text" id="apellido">

                <label>Teléfono:</label>
                <input type="text" id="telefono">

                <label>Email:</label>
                <input type="email" id="email">

                <div class="modal-actions">
                    <button id="guardar-cliente" class="btn-primary">Guardar</button>
                    <button onclick="cerrarModal()" class="btn-secondary">Cancelar</button>
                </div>
            </div>
        </div>
    `;
}

function abrirModal() {
    document.getElementById("modal-nuevo").style.display = "flex";
}
function cerrarModal() {
    document.getElementById("modal-nuevo").style.display = "none";
}

async function guardarNuevoCliente() {

    const nuevo = {
        dni: document.getElementById("dni").value,
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        telefono: document.getElementById("telefono").value,
        email: document.getElementById("email").value
    };

    try {
        const response = await fetch("https://localhost:7110/api/Cliente", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevo)
        });

        if (!response.ok) throw new Error("Error al guardar cliente");

        alert("Cliente agregado con éxito ✅");

        cerrarModal();
        cargarClientes(); // recargar listado

    } catch (error) {
        alert("❌ No se pudo agregar el cliente: " + error.message);
    }
}

// 🔵 Renderizado dinámico con estilo card aplicado
function renderizarClientes(clientes) {
    if (!clientes.length) {
        main.innerHTML = `<p style="color:white; text-align:center;">No hay clientes registrados.</p>`;
        return;
    }

    const html = `
        <section class="clientes-section">
            <div style="display:flex; justify-content:space-between; align-items:center; padding: 0 20px;">
                <h2 style="color:white;">Listado de Clientes</h2>
                <button id="btn-nuevo-cliente" class="btn-primary">+ Nuevo Cliente</button>
            </div>

            <div class="clientes-grid">
                ${clientes.map(c => `
                    <div class="card-cliente">
                        <h3>${c.nombre} ${c.apellido}</h3>
                        <p><strong>DNI:</strong> ${c.dni}</p>
                        <p><strong>Teléfono:</strong> ${c.telefono ?? "No registrado"}</p>
                        <p><strong>Email:</strong> ${c.email ?? "—"}</p>
                        <p><strong>Dirección:</strong> ${c.dirCalle ?? ""} ${c.dirNumero ?? ""}</p>
                    </div>
                `).join("")}
            </div>
        </section>

        ${crearModalNuevoCliente()}
    `;

    main.innerHTML = html;

    // 🔹 Activar botón
    document.getElementById("btn-nuevo-cliente").addEventListener("click", abrirModal);

    // 🔹 Activar botón del modal
    document.getElementById("guardar-cliente").addEventListener("click", guardarNuevoCliente);
}


// ==========================================
// FUNCIONALIDAD: INSCRIPCIÓN DE CLIENTE A SERVICIO CON JWT
// ==========================================

let clientesCache = []; // cache de clientes cargados
let serviciosCache = []; // cache de servicios

// 🔹 Crear modal de mensualidad (una sola vez)
function crearModalMensualidad() {
    if (document.getElementById("modal-mensualidad")) return;

    const modalHTML = `
        <div id="modal-mensualidad" class="modal" style="display:none;">
            <div class="modal-content">
                <h2>Inscripción a Servicio</h2>

                <label>Seleccione un servicio:</label>
                <select id="sel-servicio">
                    <option value="">-- Seleccionar servicio --</option>
                </select>

                <div class="modal-actions">
                    <button id="btn-inscribir" class="btn-primary">Aceptar</button>
                    <button id="btn-cerrar-mensualidad" class="btn-secondary">Cancelar</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);

    document.getElementById("btn-cerrar-mensualidad").onclick = () => cerrarModalMensualidad();
}

// 🔹 Abrir y cerrar modal
function abrirModalMensualidad() {
    document.getElementById("modal-mensualidad").style.display = "flex";
}
function cerrarModalMensualidad() {
    document.getElementById("modal-mensualidad").style.display = "none";
}

// 🔹 Obtener headers con token
function getAuthHeaders(contentType = "application/json") {
    const token = localStorage.getItem("token");
    const headers = { "Content-Type": contentType, "accept": "*/*" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return headers;
}

// 🔹 Obtener servicios desde API usando JWT
async function obtenerServicios() {
    if (serviciosCache.length > 0) return serviciosCache;

    try {
        const response = await fetch("https://localhost:7110/api/Servicio", {
            headers: getAuthHeaders()
        });
        if (!response.ok) throw new Error("Error al obtener servicios");
        serviciosCache = await response.json();
        return serviciosCache;
    } catch (error) {
        console.error("Error obteniendo servicios:", error);
        return [];
    }
}

// 🔹 Inscribir cliente a un servicio
async function inscribirCliente(idCliente, idServicio) {
    try {
        const response = await fetch("https://localhost:7110/api/Cliente/inscribir", {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({ idCliente, idServicio })
        });

        if (!response.ok) {
            const txt = await response.text();
            throw new Error(txt);
        }

        const data = await response.json();
        alert(`✅ ${data.mensaje}`);
        cerrarModalMensualidad();

    } catch (error) {
        console.error("Error en inscripción:", error);
        alert("❌ No se pudo registrar la inscripción: " + error.message);
    }
}

// 🔹 Activar click en cada tarjeta de cliente
function activarClickTarjetas() {
    const tarjetas = document.querySelectorAll(".card-cliente");
    tarjetas.forEach((tarjeta, index) => {
        tarjeta.addEventListener("click", async () => {
            const cliente = clientesCache[index];
            if (!cliente) return;

            crearModalMensualidad(); // crea modal si no existe
            abrirModalMensualidad();

            // Cargar servicios en el select
            const sel = document.getElementById("sel-servicio");
            sel.innerHTML = `<option value="">-- Seleccionar servicio --</option>`;
            const servicios = await obtenerServicios();
            servicios.forEach(s => {
                const opt = document.createElement("option");
                opt.value = s.idServicio ?? s.id ?? s.servicioId;
                opt.textContent = s.nombre ?? s.descripcion ?? `Servicio ${s.idServicio}`;
                sel.appendChild(opt);
            });

            // Botón de inscripción
            const btn = document.getElementById("btn-inscribir");
            btn.onclick = () => {
                const idServicio = parseInt(sel.value);
                if (!idServicio) { alert("Seleccione un servicio"); return; }
                inscribirCliente(cliente.idCliente, idServicio);
            };
        });
    });
}

// 🔹 Cache de clientes cargados
async function fetchClientesCache() {
    if (clientesCache.length === 0) {
        const token = localStorage.getItem("token");
        const response = await fetch("https://localhost:7110/api/Cliente", {
            headers: { "Authorization": "Bearer " + token }
        });
        clientesCache = await response.json();
    }
    return clientesCache;
}

// 🔹 Refactor renderizado de clientes para activar el click
const originalRenderizarClientes = renderizarClientes;
renderizarClientes = function(clientes) {
    clientesCache = clientes; // actualizar cache
    originalRenderizarClientes(clientes);
    activarClickTarjetas();
};