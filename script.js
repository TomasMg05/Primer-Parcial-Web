document.addEventListener("DOMContentLoaded", () => {
  // Si ya hay sesión, redirigir directo
  if (localStorage.getItem("usuario")) {
    window.location.href = "notas.html";
  }

  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const codigo = document.getElementById("codigo").value;
    const password = document.getElementById("password").value;

    try {
      const response = await fetch("https://24a0dac0-2579-4138-985c-bec2df4bdfcc-00-3unzo70c406dl.riker.replit.dev/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo, password })
      });

      if (!response.ok) throw new Error("Credenciales inválidas");
      const usuario = await response.json();

      // Guardar en localStorage
      localStorage.setItem("usuario", JSON.stringify(usuario));
      window.location.href = "notas.html";

    } catch (error) {
      errorMsg.textContent = "Credenciales no válidas";
      form.reset();
    }
  });
});
