import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {

  private API = 'http://localhost:3000/estudiantes';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get(this.API + '/listar');
  }

  crear(estudiante: any) {
    return this.http.post(this.API + '/agregar', estudiante);
  }

  eliminar(carnet: string) {
  return this.http.delete(this.API + '/eliminar/' + carnet);
}

}