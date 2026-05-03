class NodoEstudiante {
    constructor(estudiante) {
        this.estudiante = estudiante;
        this.next = null;
    }
}

class EstudiantesLinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    insertarAlInicio(estudiante) {
        const nuevo = new NodoEstudiante(estudiante);
        nuevo.next = this.head;
        this.head = nuevo;
        this.size++;
    }

    insertarAlFinal(estudiante) {
        const nuevo = new NodoEstudiante(estudiante);

        if (!this.head) {
            this.head = nuevo;
        } else {
            let actual = this.head;
            while (actual.next) {
                actual = actual.next;
            }
            actual.next = nuevo;
        }
        
        this.size++;
    }

    insertarEnPosicion(estudiante, indice) {
        if (indice < 0 || indice > this.size) {
            throw new Error("Índice fuera de rango");
        }

        if (indice === 0) {
            return this.insertarAlInicio(estudiante);
        }

        const nuevo = new NodoEstudiante(estudiante);
        let actual = this.head;
        let anterior = null;
        let contador = 0;

        while (contador < indice) {
            anterior = actual;
            actual = actual.next;
            contador++;
        }

        nuevo.next = actual;
        anterior.next = nuevo;
        this.size++;
    }

    eliminarPorCarnet(carnet) {
        if (!this.head) return false;

        if (this.head.estudiante.carnet === carnet) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let actual = this.head;
        let anterior = null;

        while (actual && actual.estudiante.carnet !== carnet) {
            anterior = actual;
            actual = actual.next;
        }

        if (!actual) return false;

        anterior.next = actual.next;
        this.size--;
        return true;
    }

    buscarPorCarnet(carnet) {
        let actual = this.head;
        while (actual) {
            if (actual.estudiante.carnet === carnet) {
                return actual.estudiante;
            }
            actual = actual.next;
        }
        return null;
    }

    listarTodos() {
        const lista = [];
        let actual = this.head;

        while (actual) {
            lista.push(actual.estudiante);
            actual = actual.next;
        }

        return lista;
    }

    tamaño() {
        return this.size;
    }

    invertir() {
        let prev = null;
        let actual = this.head;
        let next = null;

        while (actual) {
            next = actual.next;
            actual.next = prev;
            prev = actual;
            actual = next;
        }

        this.head = prev;
    }
}

module.exports = EstudiantesLinkedList;