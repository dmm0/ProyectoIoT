
const express = require("express");
const dotenv = require("dotenv");
const axios = require("axios");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});
