document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
        window.location.href = "notas.html";
        return;
    }

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const codigo = document.getElementById("codigo").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            const res = await fetch("https://24a0dac0-2579-4138-985c-bec2df4bdfcc-00-3unzo70c406dl.riker.replit.dev/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ codigo, password })
            });

            if (!res.ok) {
                throw new Error("Credenciales inválidas");
            }

            const data = await res.json();

            localStorage.setItem("user", JSON.stringify(data));
            window.location.href = "notas.html";

        } catch (err) {
            alert("Credenciales no válidas");
            document.getElementById("codigo").value = "";
            document.getElementById("password").value = "";
        }
    });
});
