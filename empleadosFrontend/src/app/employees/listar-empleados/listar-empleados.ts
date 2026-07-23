import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Empleado } from '../../models/empleado.model';
import { EmpleadoService } from '../../services/empleado';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-empleados',
  imports: [CurrencyPipe],
  templateUrl: './listar-empleados.html',
})
export class ListarEmpleados {
  empleados !: Empleado[];

  private empleadoServicio = inject(EmpleadoService);
  private cdr = inject(ChangeDetectorRef);
  private enrutador = inject(Router);


  ngOnInit() {
    this.obtenerEmpleados();
  }

  private obtenerEmpleados(): void {
    this.empleadoServicio.obtenerEmpleadosLista().subscribe(
      {
      next: (datos) => {
        this.empleados = datos;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener la lista de empleados: ', error);
      }
    }
  );
  }

  // Es publico por que se utiliza en el template HTML para navegar a la página de edición de un empleado específico, por ejemplo:
  //<button (click)="editarEmpleado(empleado.idEmpleado)">
  editarEmpleado(id: number): void {
    this.enrutador.navigate(['editar-empleado', id]);
  }

  eliminarEmpleado(id: number): void {
    this.empleadoServicio.eliminarEmpleado(id).subscribe({
      next: (datos) => {
        console.log('Empleado eliminado con éxito');
        this.obtenerEmpleados(); // Actualiza la lista de empleados después de eliminar uno
      },
      error: (error) => {
        console.error('Error al eliminar el empleado: ', error);
      }
    });
  }

}
