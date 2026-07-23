import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { EmpleadoService } from '../../services/empleado';
import { Empleado } from '../../models/empleado.model';
import { FormsModule } from '@angular/forms';
import { Departamento } from '../../models/departamento.model';
import { DepartamentoService } from '../../services/departamento';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editar-empleado',
  //El FormsModule permite hacer uso del ngModel para enlazar los datos del formulario con el modelo de datos en TypeScript.
  imports: [FormsModule],
  templateUrl: './editar-empleado.html',
})
export class EditarEmpleado {
  empleado: Empleado = new Empleado();
  departamentos !: Departamento[];
  private id !: number;

  private enrutador = inject(Router);
  private ruta = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private empleadoServicio = inject(EmpleadoService);
  private departamentoServicio = inject(DepartamentoService);

  ngOnInit() {
    this.id = this.ruta.snapshot.params['id'];
    this.empleadoServicio.obtenerEmpleadoPorId(this.id).subscribe({
      next: (datos) => {
        console.log('Empleado obtenido: ', datos);
        this.empleado = datos;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener el empleado: ', error);
      } 
    });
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
    this.empleadoServicio.editarEmpleadoPorId(this.id, this.empleado).subscribe({
      next: (datos) => { this.irProductoLista(); },
      error: (error) => {
        console.error('Error al actualizar el empleado: ', error);
      } 
    });
  }
  
  private irProductoLista(): void {
    this.enrutador.navigate(['/empleados']);
  }

}
