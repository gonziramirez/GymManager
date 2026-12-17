document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    const idCliente = localStorage.getItem("idCliente");

    if (!token || !idCliente) {
        alert("No estás autenticado. Redirigiendo al home...");
        window.location.href = "index.html";
        return;
    }

    // Cargar datos al inicio
    cargarDatosPersonales(idCliente, token);
    cargarMisClases(idCliente, token);
});

// ==========================================
// DATOS PERSONALES
// ==========================================
async function cargarDatosPersonales(idCliente, token) {
    const container = document.getElementById("datos-personales");
    container.innerHTML = `<p>Cargando...</p>`;

    try {
        const response = await fetch(`https://localhost:7110/api/Cliente/${idCliente}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) throw new Error("Error al obtener datos personales");

        const cliente = await response.json();

        container.innerHTML = `
            <div class="form-group">
                <label>DNI:</label>
                <input type="text" id="dni" value="${cliente.dni}" disabled>
            </div>
            <div class="form-group">
                <label>Nombre:</label>
                <input type="text" id="nombre" value="${cliente.nombre}">
            </div>
            <div class="form-group">
                <label>Apellido:</label>
                <input type="text" id="apellido" value="${cliente.apellido}">
            </div>
            <div class="form-group">
                <label>Teléfono:</label>
                <input type="text" id="telefono" value="${cliente.telefono}">
            </div>
            <div class="form-group">
                <label>Email:</label>
                <input type="email" id="email" value="${cliente.email}">
            </div>
            <div class="form-group">
                <label>Calle:</label>
                <input type="text" id="dirCalle" value="${cliente.dirCalle}">
            </div>
            <div class="form-group">
                <label>Número:</label>
                <input type="text" id="dirNumero" value="${cliente.dirNumero}">
            </div>
            <button id="btn-actualizar" class="btn-primario">Actualizar</button>
        `;

        document.getElementById("btn-actualizar").addEventListener("click", () => actualizarDatosPersonales(cliente.idCliente, token));

    } catch (error) {
        console.error(error);
        container.innerHTML = `<p class="error-msg">Error al cargar datos personales</p>`;
    }
}

async function actualizarDatosPersonales(idCliente, token) {
    const clienteActualizado = {
        idCliente: idCliente,
        dni: document.getElementById("dni").value,
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        telefono: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        dirCalle: document.getElementById("dirCalle").value,
        dirNumero: document.getElementById("dirNumero").value,
        idTipoSangre: 1
    };

    try {
        const response = await fetch(`https://localhost:7110/api/Cliente`, {
            method: "PUT",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(clienteActualizado)
        });

        if (response.ok) {
            alert("Datos actualizados con éxito");
            cargarDatosPersonales(idCliente, token);
        } else {
            const errorText = await response.text();
            alert("No se pudieron actualizar los datos: " + errorText);
        }
    } catch (error) {
        console.error(error);
        alert("Error al conectar con la API");
    }
}

// ==========================================
// MIS CLASES
// ==========================================
async function cargarMisClases(idCliente, token) {
    const container = document.getElementById("clases-container");
    container.innerHTML = `<p>Cargando tus clases...</p>`;

    try {
        const response = await fetch(`https://localhost:7110/api/Cliente/servicios/${idCliente}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) {
            if (response.status === 404) {
                container.innerHTML = `<p>Aún no te registraste en ninguna clase</p>`;
                return;
            }
            throw new Error("Error al obtener clases");
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            container.innerHTML = `<p>Aún no te registraste en ninguna clase</p>`;
            return;
        }

        container.innerHTML = data.map(clase => `
            <div class="clase-item">
                <span class="nombre-clase">${clase.descripcion}</span>
                <span class="precio">$${clase.precio}</span>
                <span class="fecha">${new Date(clase.fechaInscripcion).toLocaleDateString()}</span>
            </div>
        `).join("");

    } catch (error) {
        console.error(error);
        container.innerHTML = `<p class="error-msg">No se pudieron cargar tus clases.</p>`;
    }
}

// ==========================================
// LOGOUT
// ==========================================
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("idCliente");
    window.location.href = "log-in.html";
}
