const HistorialInscripcionesDLL = require("../services/HistorialInscripcionesDLL");

class Estudiante {
    constructor(carnet, nombre, carrera, edad) {
        this.carnet = carnet;
        this.nombre = nombre;
        this.carrera = carrera;
        this.edad = edad;
        this.historial = new HistorialInscripcionesDLL();
    }
}

module.exports = Estudiante;