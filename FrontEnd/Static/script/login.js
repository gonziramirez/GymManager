document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // Evita refresh del form

        const dni = document.getElementById("dni").value.trim();
        const password = document.getElementById("passwor").value.trim();

        if (!dni || !password) {
            alert("Por favor, complete todos los campos.");
            return;
        }

        const loginDTO = { dni, password };

        try {
            // NUEVO ENDPOINT
            const response = await fetch("https://localhost:7110/api/Cliente/loginCliente", {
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

            // Guardar token y idCliente
            localStorage.setItem("token", data.token);
            localStorage.setItem("idCliente", data.idCliente);

            window.location.href = "landing-client.html";

        } catch (error) {
            console.error("Error al intentar logear:", error);
            alert("Hubo un problema con la conexión al servidor.");
        }
    });
});
