document.addEventListener("DOMContentLoaded", async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("codigo").textContent = user.codigo;
    document.getElementById("nombre").textContent = user.nombre;

    try {
        const res = await fetch(`https://24a0dac0-2579-4138-985c-bec2df4bdfcc-00-3unzo70c406dl.riker.replit.dev/students/${user.codigo}/notas`);
        if (!res.ok) throw new Error("Error al obtener notas");

        const notas = await res.json();

        const tabla = document.getElementById("tabla-notas").querySelector("tbody");
        tabla.innerHTML = "";

        let sumaPonderada = 0;
        let sumaCreditos = 0;

        notas.forEach(n => {
            const def = (((n.p1 + n.p2 + n.p3) / 3) * 0.7) + (n.ef * 0.3);
            const fila = `
                <tr>
                    <td>${n.asignatura}</td>
                    <td>${n.creditos}</td>
                    <td>${n.p1}</td>
                    <td>${n.p2}</td>
                    <td>${n.p3}</td>
                    <td>${n.ef}</td>
                    <td>${def.toFixed(2)}</td>
                </tr>
            `;
            tabla.innerHTML += fila;

            sumaPonderada += def * n.creditos;
            sumaCreditos += n.creditos;
        });

        const promedio = sumaCreditos > 0 ? (sumaPonderada / sumaCreditos) : 0;
        document.getElementById("promedio").textContent = promedio.toFixed(2);

    } catch (err) {
        console.error(err);
        alert("No se pudieron cargar las notas");
    }

    document.getElementById("logout").addEventListener("click", () => {
        localStorage.removeItem("user");
        window.location.href = "index.html";
    });
});
