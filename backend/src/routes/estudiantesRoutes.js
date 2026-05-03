const express = require("express");
const router = express.Router();

const fs = require("fs");
const path = require("path");

const EstudiantesLinkedList = require("../services/EstudiantesLinkedList");
const Estudiante = require("../models/Estudiante");

const listaEstudiantes = new EstudiantesLinkedList();

const filePath = path.join(__dirname, "../data/estudiantes.json");

// =====================
// CARGAR DATOS AL INICIAR
// =====================
if (fs.existsSync(filePath)) {
    try {
        const data = JSON.parse(fs.readFileSync(filePath));

        data.forEach(e => {
            const nuevo = new Estudiante(e.carnet, e.nombre, e.carrera, e.edad);

            // reconstruir historial correctamente
            if (e.historial && Array.isArray(e.historial)) {
                e.historial.forEach(h => {
                    nuevo.historial.agregar(h.curso, h.fecha);
                });
            }

            listaEstudiantes.insertarAlFinal(nuevo);
        });

    } catch (error) {
        console.log("Error leyendo JSON:", error.message);
    }
}

// =====================
// GUARDAR DATOS
// =====================
function guardarDatos(lista) {
    const datos = lista.listarTodos().map(est => {
        return {
            carnet: est.carnet,
            nombre: est.nombre,
            carrera: est.carrera,
            edad: est.edad,
            historial: est.historial.listar() // 👈 SOLO DATOS, no nodos
        };
    });

    fs.writeFileSync(filePath, JSON.stringify(datos, null, 2));
}
// =====================
// ESTUDIANTES
// =====================

// Crear estudiante
router.post("/agregar", (req, res) => {
    const { carnet, nombre, carrera, edad } = req.body;

    if (!carnet || !nombre) {
        return res.status(400).json({ mensaje: "Datos incompletos" });
    }

    const nuevo = new Estudiante(carnet, nombre, carrera, edad);
    listaEstudiantes.insertarAlFinal(nuevo);

    guardarDatos(listaEstudiantes);

    res.json({ mensaje: "Estudiante agregado", estudiante: nuevo });
});

// Listar todos
router.get("/listar", (req, res) => {
    const datos = listaEstudiantes.listarTodos().map(est => ({
        carnet: est.carnet,
        nombre: est.nombre,
        carrera: est.carrera,
        edad: est.edad,
        historial: est.historial.listar() // 👈 SOLO DATOS
    }));

    res.json(datos);
});

// Buscar por carnet
router.get("/buscar/:carnet", (req, res) => {
    const carnet = req.params.carnet;
    const encontrado = listaEstudiantes.buscarPorCarnet(carnet);

    if (!encontrado) {
        return res.status(404).json({ mensaje: "No encontrado" });
    }

    res.json({
    carnet: encontrado.carnet,
    nombre: encontrado.nombre,
    carrera: encontrado.carrera,
    edad: encontrado.edad,
    historial: encontrado.historial.listar()
});

});

// Eliminar estudiante
router.delete("/eliminar/:carnet", (req, res) => {
    const carnet = req.params.carnet;
    const eliminado = listaEstudiantes.eliminarPorCarnet(carnet);

    if (!eliminado) {
        return res.status(404).json({ mensaje: "No encontrado" });
    }

    guardarDatos(listaEstudiantes);

    res.json({ mensaje: "Estudiante eliminado" });
});

// Invertir lista
router.put("/invertir", (req, res) => {
    listaEstudiantes.invertir();
    res.json({ mensaje: "Lista invertida" });
});

// =====================
// HISTORIAL (DLL)
// =====================

// Agregar curso
router.post("/historial/agregar/:carnet", (req, res) => {
    const { carnet } = req.params;
    const { curso, fecha } = req.body;

    if (!curso || !fecha) {
        return res.status(400).json({ mensaje: "Curso y fecha son obligatorios" });
    }

    const estudiante = listaEstudiantes.buscarPorCarnet(carnet);

    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    estudiante.historial.agregar(curso, fecha);

    guardarDatos(listaEstudiantes);

    res.json({
        mensaje: "Curso agregado",
        historial: estudiante.historial.listar()
    });
});

// Ver historial
router.get("/historial/:carnet", (req, res) => {
    const estudiante = listaEstudiantes.buscarPorCarnet(req.params.carnet);

    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    res.json(estudiante.historial.listar());
});

// Ver invertido
router.get("/historial/invertido/:carnet", (req, res) => {
    const estudiante = listaEstudiantes.buscarPorCarnet(req.params.carnet);

    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    res.json(estudiante.historial.listarInvertido());
});

// Ordenar historial
router.get("/historial/ordenado/:carnet", (req, res) => {
    const estudiante = listaEstudiantes.buscarPorCarnet(req.params.carnet);

    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    estudiante.historial.ordenarPorFecha();

    guardarDatos(listaEstudiantes);

    res.json(estudiante.historial.listar());
});

// Eliminar curso
router.delete("/historial/:carnet/:curso", (req, res) => {
    const { carnet, curso } = req.params;

    const estudiante = listaEstudiantes.buscarPorCarnet(carnet);

    if (!estudiante) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    const eliminado = estudiante.historial.eliminarPorCurso(curso);

    if (!eliminado) {
        return res.status(404).json({ mensaje: "Curso no encontrado" });
    }

    guardarDatos(listaEstudiantes);

    res.json({
        mensaje: "Curso eliminado",
        historial: estudiante.historial.listar()
    });
});

module.exports = router;