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


// Control de la puerta principal

async function controlarPuerta(estado) {

    try {

        const respuesta = await fetch("http://localhost:3000/api/puerta", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ estado: estado })
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.error);
        }

        const estadoPuerta = document.getElementById("estadoPuerta");

        if (estado === "abrir") {
            estadoPuerta.textContent = "Estado: Abierta";
        } else {
            estadoPuerta.textContent = "Estado: Cerrada";
        }

        console.log(datos.mensaje);

    } catch (error) {

        console.error("Error al controlar la puerta:", error);

    }

}

async function actualizarEmergencia() {
    try {
        const respuesta = await fetch(
            "http://localhost:3000/api/emergencia"
        );

        if (!respuesta.ok) {
            throw new Error("Error al consultar emergencia");
        }

        const datos = await respuesta.json();

        document.getElementById("estadoEmergencia").textContent =
            Number(datos.emergencia) === 1
                ? "Estado: Abierta"
                : "Estado: Cerrada";

    } catch (error) {
        console.error("Error de emergencia:", error);
    }
}

actualizarEmergencia();
setInterval(actualizarEmergencia, 3000);

// Botón abrir
document.getElementById("abrirPuerta").addEventListener("click", () => {
    controlarPuerta("abrir");
});

// Botón cerrar
document.getElementById("cerrarPuerta").addEventListener("click", () => {
    controlarPuerta("cerrar");
});
