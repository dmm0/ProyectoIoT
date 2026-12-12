
const express = require("express");
const dotenv = require("dotenv");
const axios = require("axios");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("Servidor del Data Center funcionando :D");
});

// Consulta de temperatura
app.get("/api/temperatura", async (req, res) => {
    try {
        const respuesta = await axios.get(
            `https://api.particle.io/v1/devices/${process.env.PARTICLE_DEVICE_ID}/temperatura`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PARTICLE_ACCESS_TOKEN}`
                }
            }
        );

        res.json({
            temperatura: respuesta.data.result
        });

    } catch (error) {
        console.error(error.response?.data || error.message);

        res.status(500).json({
            error: "Error al consultar Particle"
        });
    }
});

app.post("/api/puerta", async (req, res) => {

    try {

        const { estado } = req.body;

        if (!["abrir", "cerrar"].includes(estado)) {
            return res.status(400).json({
                error: "Estado de puerta no válido"
            });
        }

        const respuesta = await axios.post(
            `https://api.particle.io/v1/devices/${process.env.PARTICLE_DEVICE_ID}/controlarPuerta`,
            new URLSearchParams({
                arg: estado
            }).toString(),
            {
                headers: {
                    Authorization: `Bearer ${process.env.PARTICLE_ACCESS_TOKEN}`,
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        res.json({
            mensaje: `Solicitud para ${estado} la puerta enviada`,
            resultado: respuesta.data.return_value
        });

    } catch (error) {

        console.error("ERROR COMPLETO:");
        console.error("Mensaje:", error.message);
        console.error("Respuesta Particle:", error.response?.data);
        console.error("Estado HTTP:", error.response?.status);

        res.status(500).json({
            error: "No se pudo controlar la puerta"
        });

    }

});

app.get("/api/emergencia", async (req, res) => {
    try {
        const respuesta = await axios.get(
            `https://api.particle.io/v1/devices/${process.env.PARTICLE_DEVICE_ID}/emergencia`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PARTICLE_ACCESS_TOKEN}`
                }
            }
        );

        res.json({
            emergencia: respuesta.data.result
        });

    } catch (error) {
        console.error(error.response?.data || error.message);

        res.status(500).json({
            error: "Error al consultar emergencia"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});
