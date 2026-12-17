// ===========================================================
// UTILIDAD: Construir headers con token
// ===========================================================
function getAuthHeaders(contentType = "application/json") {
    const token = localStorage.getItem("token");
    const headers = { "accept": "*/*" };

    if (contentType) headers["Content-Type"] = contentType;
    if (token) headers["Authorization"] = `Bearer ${token}`;

    return headers;
}

// ===========================================================
// OBTENER CLASES DESDE LA API
// ===========================================================
async function obtenerClases() {
    try {
        const response = await fetch("https://localhost:7110/api/Servicio", {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) throw new Error("Error al obtener clases");

        return await response.json();
    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}

// ===========================================================
// RENDER CLASES EN MAIN
// ===========================================================
async function renderClases() {
    const main = document.getElementById("main-content");

    main.innerHTML = `
        <div class="clases-top-bar">
            <button id="btn-nueva-clase" class="btn-primario">Crear Clase</button>

            <label class="switch">
                <input type="checkbox" id="toggle-orden">
                <span class="slider round"></span>
            </label>
            <span>Ordenar por inscriptos</span>
        </div>
    `;

    const grid = document.createElement("div");
    grid.classList.add("clases-grid");

    const clases = await obtenerClases();

    clases.forEach(cl => {
        const card = document.createElement("div");
        card.classList.add("clase-card");

        card.innerHTML = `
            <h3>${cl.descripcion}</h3>
            <p><strong>Precio:</strong> $${cl.precio}</p>
        `;

        grid.appendChild(card);
    });

    main.appendChild(grid);

    // Botón para abrir modal
    document.getElementById("btn-nueva-clase").addEventListener("click", () => {
        crearModalNuevaClase();
        setTimeout(() => {
            document.getElementById("modal-nuevaClase").classList.add("show");
        }, 10);
    });

    // Toggle ordenar
    const toggleOrden = document.getElementById("toggle-orden");
    toggleOrden.addEventListener("change", async () => {
        if (toggleOrden.checked) {
            await renderClasesOrdenadas();
        } else {
            await renderClases();
        }
    });
}

// ===========================================================
// RENDER CLASES ORDENADAS POR INSCRIPTOS
// ===========================================================
async function renderClasesOrdenadas() {
    const main = document.getElementById("main-content");
    const gridExistente = main.querySelector(".clases-grid");

    if (gridExistente) {
        gridExistente.style.transition = "opacity 0.3s";
        gridExistente.style.opacity = 0;
        await new Promise(r => setTimeout(r, 300));
    }

    let clases = [];
    try {
        const response = await fetch("https://localhost:7110/api/Servicio/cantidad-inscriptos", {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) throw new Error("Error al obtener clases ordenadas");

        clases = await response.json();
    } catch (error) {
        console.error(error);
    }

    const grid = document.createElement("div");
    grid.classList.add("clases-grid");
    grid.style.opacity = 0;

    clases.forEach(cl => {
        const card = document.createElement("div");
        card.classList.add("clase-card");

        card.innerHTML = `
            <h3>${cl.descripcion}</h3>
            <p><strong>Inscriptos:</strong> ${cl.cantidadInscriptos}</p>
        `;

        grid.appendChild(card);
    });

    if (gridExistente) gridExistente.remove();
    main.appendChild(grid);

    setTimeout(() => {
        grid.style.transition = "opacity 0.3s";
        grid.style.opacity = 1;
    }, 10);
}

// ===========================================================
// EVENTO NAV: BOTÓN "CLASES"
// ===========================================================
document.addEventListener("DOMContentLoaded", () => {
    const btnClases = document.querySelector('button[data-section="clases"]');
    if (btnClases) btnClases.addEventListener("click", renderClases);
});

// ===========================================================
// MODAL CREAR NUEVA CLASE
// ===========================================================
function crearModalNuevaClase() {
    if (document.getElementById("modal-nuevaClase")) {
        document.getElementById("modal-nuevaClase").classList.add("show");
        return;
    }

    const modal = document.createElement("div");
    modal.id = "modal-nuevaClase";
    modal.className = "modal-nuevaClase";

    modal.innerHTML = `
        <div class="modal-nuevaClase-content animate-in">
            <h2>Nueva Clase</h2>

            <div class="form-group">
                <label>Descripción</label>
                <input type="text" id="clase-desc" placeholder="Ej: Yoga">
                <small class="error-msg" id="err-desc"></small>
            </div>

            <div class="form-group">
                <label>Precio</label>
                <input type="number" id="clase-precio" placeholder="Ej: 2500">
                <small class="error-msg" id="err-precio"></small>
            </div>

            <div class="modal-nuevaClase-buttons">
                <button id="btn-crearClase-aceptar">Aceptar</button>
                <button id="btn-crearClase-cerrar">Cancelar</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const modalContent = modal.querySelector(".modal-nuevaClase-content");

    modal.addEventListener("click", (e) => {
        if (e.target === modal) cerrarModal2(modal, modalContent);
    });

    document.getElementById("btn-crearClase-cerrar")
        .addEventListener("click", () => cerrarModal2(modal, modalContent));

    document.getElementById("btn-crearClase-aceptar").addEventListener("click", async () => {
        const descripcion = document.getElementById("clase-desc");
        const precio = document.getElementById("clase-precio");

        let valido = true;

        if (descripcion.value.trim() === "") {
            mostrarError(descripcion, "Ingrese una descripción");
            valido = false;
        } else limpiarError(descripcion);

        if (precio.value.trim() === "" || parseFloat(precio.value) <= 0) {
            mostrarError(precio, "Ingrese un precio válido");
            valido = false;
        } else limpiarError(precio);

        if (!valido) return;

        const nuevaClase = {
            descripcion: descripcion.value.trim(),
            precio: parseFloat(precio.value)
        };

        try {
            const resp = await fetch("https://localhost:7110/api/Servicio", {
                method: "POST",
                headers: getAuthHeaders("application/json"),
                body: JSON.stringify(nuevaClase)
            });

            if (resp.ok) {
                alert("Clase creada con éxito.");
                cerrarModal2(modal, modalContent);
                renderClases();
            } else {
                alert("No se pudo crear la clase.");
            }
        } catch (err) {
            console.error(err);
            alert("Error al conectar con la API.");
        }
    });
}

// ===========================================================
// AUXILIARES
// ===========================================================
function cerrarModal2(modal, modalContent) {
    modalContent.classList.remove("animate-in");
    modalContent.classList.add("animate-out");

    setTimeout(() => {
        modal.classList.remove("show");
        modalContent.classList.remove("animate-out");
        modalContent.classList.add("animate-in");
    }, 200);
}

function mostrarError(input, mensaje) {
    input.classList.add("input-error");
    input.parentElement.querySelector(".error-msg").textContent = mensaje;
}

function limpiarError(input) {
    input.classList.remove("input-error");
    input.parentElement.querySelector(".error-msg").textContent = "";
}
