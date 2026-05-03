class NodoHistorial {
    constructor(curso, fecha) {
        this.curso = curso;
        this.fecha = fecha;
        this.next = null;
        this.prev = null;
    }
}

class HistorialInscripcionesDLL {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    agregar(curso, fecha) {
        const nuevo = new NodoHistorial(curso, fecha);

        if (!this.head) {
            this.head = this.tail = nuevo;
        } else {
            this.tail.next = nuevo;
            nuevo.prev = this.tail;
            this.tail = nuevo;
        }

        this.size++;
    }

    listar() {
        const lista = [];
        let actual = this.head;

        while (actual) {
            lista.push({
                curso: actual.curso,
                fecha: actual.fecha
            });
            actual = actual.next;
        }

        return lista;
    }

    listarInvertido() {
        const lista = [];
        let actual = this.tail;

        while (actual) {
            lista.push({
                curso: actual.curso,
                fecha: actual.fecha
            });
            actual = actual.prev;
        }

        return lista;
    }

    ordenarPorFecha() {
    if (!this.head) return;

    let cambiado;

    do {
        cambiado = false;
        let actual = this.head;

        while (actual.next) {
            if (actual.fecha > actual.next.fecha) {
                // Intercambiar datos (NO nodos)
                let tempCurso = actual.curso;
                let tempFecha = actual.fecha;

                actual.curso = actual.next.curso;
                actual.fecha = actual.next.fecha;

                actual.next.curso = tempCurso;
                actual.next.fecha = tempFecha;

                cambiado = true;
            }
            actual = actual.next;
        }
    } while (cambiado);
}

eliminarPorCurso(curso) {
    let actual = this.head;

    while (actual) {
        if (actual.curso === curso) {

            // Caso 1: único nodo
            if (this.head === this.tail) {
                this.head = this.tail = null;
            }
            // Caso 2: eliminar cabeza
            else if (actual === this.head) {
                this.head = this.head.next;
                this.head.prev = null;
            }
            // Caso 3: eliminar cola
            else if (actual === this.tail) {
                this.tail = this.tail.prev;
                this.tail.next = null;
            }
            // Caso 4: nodo intermedio
            else {
                actual.prev.next = actual.next;
                actual.next.prev = actual.prev;
            }

            this.size--;
            return true;
        }

        actual = actual.next;
    }

    return false;
}

}



module.exports = HistorialInscripcionesDLL;