// login.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const dniInput = document.getElementById("dni");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // evitar recarga de la página

        const dni = dniInput.value.trim();

        if (!dni) {
            alert("Ingrese un DNI válido");
            return;
        }

        try {
            const response = await fetch("https://localhost:7110/api/Cliente/controlAcceso", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "accept": "*/*"
                },
                body: JSON.stringify({ dni })
            });

            // Limpiar el campo DNI luego de enviar
            dniInput.value = "";

            if (!response.ok) {
                alert("Acceso denegado o error en el servidor");
                return;
            }

            const data = await response.json();

            if (data.mensaje?.toLowerCase().includes("permitido")) {
                alert(`✅ Acceso permitido\nBienvenido ${data.nombreCompleto}`);
            } else {
                alert(`❌ Acceso denegado: ${data.mensaje}`);
            }

        } catch (error) {
            console.error(error);
            dniInput.value = ""; // limpiar también en caso de error
            alert("❌ Error al conectar con el servidor");
        }
    });
});
