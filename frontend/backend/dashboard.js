console.log("Data Center Dashboard iniciado");


const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");

toggleSidebar.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
});

async function actualizarTemperatura() {

    try {

        const respuesta = await fetch("http://localhost:3000/api/temperatura");

        if (!respuesta.ok) {
            throw new Error("Error al consultar temperatura");
        }

        const datos = await respuesta.json();

        document.getElementById("temperatura").textContent =
            Number(datos.temperatura).toFixed(1);

        document.getElementById("estadoTemperatura").textContent =
            "Sensor conectado";

    } catch (error) {

        console.error(error);

        document.getElementById("estadoTemperatura").textContent =
            "Sin conexión";

    }

}

// Actualizar cada 3 segundos
actualizarTemperatura();
setInterval(actualizarTemperatura, 3000);