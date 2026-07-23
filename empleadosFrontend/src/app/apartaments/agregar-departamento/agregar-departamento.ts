import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Departamento } from '../../models/departamento.model';
import { ListarDepartamento } from "../listar-departamento/listar-departamento";
import { Router } from '@angular/router';
import { DepartamentoService } from '../../services/departamento';

@Component({
  selector: 'app-agregar-departamento',
  imports: [FormsModule, ListarDepartamento],
  templateUrl: './agregar-departamento.html',
})
export class AgregarDepartamento {

  departamento: Departamento = new Departamento();

  private departamentoServicio = inject(DepartamentoService);
  private enrutador = inject(Router);
 

  onSubmit() {
    this.guardarDepartamento();
  }

  private guardarDepartamento(): void {
    this.departamentoServicio.agregarDepartamento(this.departamento).subscribe({
      next: (datos) => {
        console.log('Departamento agregado: ', datos);
        this.enrutador.navigate(['/empleados']);
      },
      error: (error) => {
        console.error('Error al agregar el departamento: ', error);
      }
    });
  }
}
