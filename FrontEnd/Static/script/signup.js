// signup.js

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // Evita recargar la página

        // Obtener valores de los inputs
        const nombre = document.getElementById("first-name").value.trim();
        const apellido = document.getElementById("last-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefono = document.getElementById("phone-number").value.trim();
        const dni = document.getElementById("dni").value.trim();
        const contraseña = document.getElementById("password").value.trim();

        // Construir objeto DTO EXACTO como espera el backend
        const clienteDto = {
            dni: dni,
            nombre: nombre,
            apellido: apellido,
            telefono: telefono,
            email: email,
            contraseña: contraseña
        };

        try {
            const response = await fetch("https://localhost:7110/api/Cliente", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(clienteDto)
            });

            if (!response.ok) {
                const errorText = await response.text();
                alert("⚠ Ocurrió un error al crear la cuenta: " + errorText);
                return;
            }

            // Si todo salió bien
            alert("✅ Cuenta creada con éxito. Ahora puedes iniciar sesión.");
            window.location.href = "/log-in.html";

        } catch (error) {
            console.error("Error:", error);
            alert("❌ Error de conexión con el servidor.");
        }
    });

});
