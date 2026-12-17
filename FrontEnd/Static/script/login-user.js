document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const dni = document.getElementById("dni").value.trim();
        const password = document.getElementById("passwor").value.trim();

        if (!dni || !password) {
            alert("Por favor, complete todos los campos.");
            return;
        }

        const loginDTO = { dni, password };

        try {
            const response = await fetch("https://localhost:7110/api/Empleado/loginEmpleado", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginDTO)
            });

            if (!response.ok) {
                const errorText = await response.text();
                alert("Error: " + errorText);
                return;
            }

            const data = await response.json();

            // Guardar token y idEmpleado
            localStorage.setItem("token", data.token);
            localStorage.setItem("idEmpleado", data.idEmpleado);

            // Redirigir al landing
            window.location.href = "/landing-user.html";

        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            alert("Hubo un problema con la conexión al servidor.");
        }
    });
});
