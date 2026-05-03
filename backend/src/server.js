const express = require("express");
const cors = require("cors");

const estudiantesRoutes = require("./routes/estudiantesRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Ruta principal para probar que el servidor funciona
app.get("/", (req, res) => {
    res.send({ message: "API funcionando correctamente" });
});

// Registrar rutas
app.use("/estudiantes", estudiantesRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Servidor backend iniciado en http://localhost:" + PORT);
});