import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudiantesService } from '../../services/estudiantes.service';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes.component.html',
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent {

  estudiantes: any[] = [];

  nuevo = {
    carnet: '',
    nombre: '',
    carrera: '',
    edad: 0
  };

  constructor(private servicio: EstudiantesService) {
    this.cargar();
  }

  cargar() {
    this.servicio.listar().subscribe((data: any) => {
      this.estudiantes = data;
    });
  }

  crear() {
    this.servicio.crear(this.nuevo).subscribe(() => {
      this.cargar();
    });
  }
  
  eliminar(carnet: string) {
  this.servicio.eliminar(carnet).subscribe(() => {
    this.cargar();
  });
}

}