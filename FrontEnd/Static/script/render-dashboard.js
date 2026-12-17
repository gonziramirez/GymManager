function reload(){
    window.location.href = "/landing-user.html";
}

// ==========================================
// DASHBOARD PRINCIPAL
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderDashboard();
});

async function renderDashboard() {
    const main = document.getElementById("main-content");
    main.innerHTML = `
        <h2>Dashboard</h2>
        <div id="dashboard" class="dashboard-container">
            <div id="top-horas" class="dashboard-card">
                <h3>Top Horas con Mayor Concurrencia</h3>
                <div class="slider-container">
                    <label for="dias-slider">Días atrás: <span id="dias-value">30</span></label>
                    <input type="range" id="dias-slider" min="0" max="100" value="30">
                </div>
                <div id="top-horas-list" class="top-list"></div>
            </div>

            <div id="ultimos-asistentes" class="dashboard-card">
                <h3>Últimos Asistentes del Día</h3>
                <div id="asistentes-list" class="top-list">
                    <p>Cargando...</p>
                </div>
            </div>

            <div id="dashboard-3" class="dashboard-card">
                <h3>Clima de la Sucursal</h3>
                <div class="sucursal-container">
                    <label for="sucursal-select">Seleccione una sucursal:</label>
                    <select id="sucursal-select">
                        <option value="">Cargando sucursales...</option>
                    </select>
                </div>
                <div id="clima-info" class="clima-info">
                    <p>Seleccione una sucursal para ver el clima.</p>
                </div>
            </div>
        </div>
    `;

    // Inicializar slider
    const slider = document.getElementById("dias-slider");
    const spanValue = document.getElementById("dias-value");
    slider.addEventListener("input", () => {
        spanValue.textContent = slider.value;
    });
    slider.addEventListener("change", () => {
        cargarTopHoras(parseInt(slider.value));
    });

    // Cargar datos iniciales
    cargarTopHoras(parseInt(slider.value));
    cargarUltimosAsistentes();
    cargarSucursales(); // NUEVO: dashboard 3

    // Inyectar estilos CSS
    agregarEstilosDashboard();
}

// ==========================================
// OBTENER TOP HORAS DESDE API
// ==========================================
async function cargarTopHoras(diasAtras) {
    const container = document.getElementById("top-horas-list");
    container.innerHTML = `<p>Cargando...</p>`;

    try {
        const response = await fetch(`https://localhost:7110/api/Servicio/TopHoras?diasAtras=${diasAtras}`);
        if (!response.ok) throw new Error("Error al obtener top horas");
        const data = await response.json();

        if (data.length === 0) {
            container.innerHTML = `<p>No hay datos.</p>`;
            return;
        }

        // Animación: fade out
        container.style.opacity = 0;
        await new Promise(r => setTimeout(r, 200));

        // Render de lista
        container.innerHTML = data.map(item => `
            <div class="top-list-item">
                <span class="hora">Hora: ${item.hora}:00</span>
                <span class="cantidad">Clientes: ${item.cantidadClientes}</span>
            </div>
        `).join("");

        // Fade in
        container.style.transition = "opacity 0.3s";
        container.style.opacity = 1;

    } catch (error) {
        console.error(error);
        container.innerHTML = `<p>Error al cargar datos.</p>`;
    }
}

// ==========================================
// OBTENER ÚLTIMOS ASISTENTES
// ==========================================
async function cargarUltimosAsistentes() {
    const container = document.getElementById("asistentes-list");
    container.innerHTML = `<p>Cargando...</p>`;

    try {
        const response = await fetch("https://localhost:7110/api/Servicio/UltimosAsistentes");
        if (!response.ok) throw new Error("Error al obtener últimos asistentes");
        const data = await response.json();

        if (!data || data.length === 0) {
            container.innerHTML = `<p>Sin ingresos registrados hoy</p>`;
            return;
        }

        // Animación fade out
        container.style.opacity = 0;
        await new Promise(r => setTimeout(r, 200));

        // Render de la lista de asistentes
        container.innerHTML = data.map(a => `
            <div class="top-list-item">
                <span class="hora">${a.horaIngreso}</span>
                <span class="nombre">${a.nombreCompleto}</span>
            </div>
        `).join("");

        // Fade in
        container.style.transition = "opacity 0.3s";
        container.style.opacity = 1;

    } catch (error) {
        console.error(error);
        container.innerHTML = `<p>Error al cargar datos.</p>`;
    }
}

// ==========================================
// CARGAR SUCURSALES Y CLIMA CON ANIMACIÓN
// ==========================================
async function cargarSucursales() {
    const select = document.getElementById("sucursal-select");
    const climaInfo = document.getElementById("clima-info");

    try {
        const response = await fetch("https://localhost:7110/api/Servicio/sucursales");
        if (!response.ok) throw new Error("Error al obtener sucursales");
        const data = await response.json();

        // Limpiar y poblar select
        select.innerHTML = `<option value="">-- Seleccione una sucursal --</option>`;
        data.forEach(s => {
            const option = document.createElement("option");
            option.value = s.idSucursal;
            option.textContent = s.direccionCompleta;
            option.dataset.lat = s.latitud;
            option.dataset.lon = s.longitud;
            select.appendChild(option);
        });

        // Evento al cambiar selección
        select.addEventListener("change", async () => {
            const selected = select.selectedOptions[0];
            const lat = selected.dataset.lat;
            const lon = selected.dataset.lon;

            // Animación fade-out antes de actualizar contenido
            climaInfo.style.opacity = 0;

            setTimeout(async () => {
                if (!lat || !lon) {
                    climaInfo.innerHTML = `<p>No se puede mostrar el clima en este momento</p>`;
                    climaInfo.style.opacity = 1;
                    return;
                }

                // Llamada a Open-Meteo API
                climaInfo.innerHTML = `<p>Cargando clima...</p>`;
                try {
                    const climaResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
                    if (!climaResp.ok) throw new Error("Error al obtener clima");
                    const climaData = await climaResp.json();
                    const temp = climaData.current_weather?.temperature;

                    if (temp !== undefined) {
                        climaInfo.innerHTML = `<p>Temperatura actual: <strong>${temp}°C</strong></p>`;
                    } else {
                        climaInfo.innerHTML = `<p>No se puede mostrar el clima en este momento</p>`;
                    }
                } catch (err) {
                    console.error(err);
                    climaInfo.innerHTML = `<p>No se puede mostrar el clima en este momento</p>`;
                }

                // Fade-in
                climaInfo.style.transition = "opacity 0.5s";
                climaInfo.style.opacity = 1;
            }, 300); // tiempo de fade-out
        });

    } catch (error) {
        console.error(error);
        select.innerHTML = `<option value="">Error al cargar sucursales</option>`;
    }
}

// ==========================================
// ESTILOS DINÁMICOS
// ==========================================
function agregarEstilosDashboard() {
    if (document.getElementById("dashboard-styles")) return;

    const style = document.createElement("style");
    style.id = "dashboard-styles";
    style.textContent = `
        #landing-logo{
            cursor: pointer;
            transition: 1s;
        }
        #landing-logo:hover{
            scale: 1.1;
            transition: 1s;
        }
        #landing-logo h1{
            user-select: none;
            -webkit-user-select: none;
        }
        button{
            cursor: pointer;
        }
        .dashboard-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        .dashboard-card {
            background: #fff;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .slider-container {
            margin: 10px 0;
        }
        input[type="range"] {
            width: 100%;
            cursor: pointer;
        }
        .top-list {
            margin-top: 10px;
        }
        .top-list-item {
            display: flex;
            justify-content: space-between;
            padding: 8px 12px;
            background: #f4f4f4;
            margin-bottom: 8px;
            border-radius: 6px;
            transition: transform 0.2s;
        }
        .top-list-item:hover {
            transform: scale(1.02);
            background: #e0e0ff;
        }
        .top-list-item .hora {
            font-weight: 600;
        }
        .top-list-item .cantidad,
        .top-list-item .nombre {
            font-weight: 500;
        }
        .sucursal-container {
            margin: 10px 0;
        }
        #sucursal-select {
            width: 100%;
            padding: 8px;
            border-radius: 6px;
            border: 1px solid #d0d0d0;
            font-size: 14px;
        }
        .clima-info {
            margin-top: 10px;
            padding: 10px;
            background: #f4f4f4;
            border-radius: 6px;
            min-height: 40px;
            transition: opacity 0.5s;
        }
    `;
    document.head.appendChild(style);
}
