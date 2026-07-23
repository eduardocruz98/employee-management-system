import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Departamento } from '../../models/departamento.model';
import { DepartamentoService } from '../../services/departamento';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../../models/empleado.model';
import { EmpleadoService } from '../../services/empleado';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-empleado',
  //Se agrega el FormsModule para poder usar ngModel en el formulario - two-way data binding
  imports: [FormsModule],
  templateUrl: './agregar-empleado.html',
})
export class AgregarEmpleado {
  departamentos !: Departamento[];
  empleado: Empleado = new Empleado();

  private departamentoServicio = inject(DepartamentoService);
  private empleadoServicio = inject(EmpleadoService);
  private cdr = inject(ChangeDetectorRef);
  private enrutador = inject(Router);

  ngOnInit() {
    this.obtenerDepartamentos();
  }

  onSubmit() {
    this.guardarEmpleado();
  }


  private obtenerDepartamentos(): void {
    this.departamentoServicio.obtenerDepartamentosLista().subscribe({
      next: (datos) => {
        this.departamentos = datos;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener la lista de departamentos: ', error);
      } 
    });
  }

  private guardarEmpleado(): void {
    this.empleadoServicio.agregarEmpleado(this.empleado).subscribe({
      next: (datos) => {
        console.log('Empleado agregado: ', datos);
        this.enrutador.navigate(['/empleados']);
      },
      error: (error) => {
        console.error('Error al agregar el empleado: ', error);
      }
    });
  }
}
