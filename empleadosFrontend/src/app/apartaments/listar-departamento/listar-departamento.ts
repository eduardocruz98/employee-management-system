import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Departamento } from '../../models/departamento.model';
import { DepartamentoService } from '../../services/departamento';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-listar-departamento',
  imports: [],
  templateUrl: './listar-departamento.html',
})
export class ListarDepartamento {
  departamentos !: Departamento[];
  departamento: Departamento = new Departamento();

  private enrutador = inject(Router);
  private cdr = inject(ChangeDetectorRef); 
  private departamentoServicio = inject(DepartamentoService);

  ngOnInit() {
    this.obtenerDepartamentos();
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

  editarDepartamento(id: number): void {
    this.enrutador.navigate(['editar-departamento', id]);
  }
  
  eliminarDepartamento(id: number): void {
    this.departamentoServicio.eliminarDepartamento(id).subscribe({
      next: (datos) => {
        console.log('Departamento eliminado con éxito');
        this.obtenerDepartamentos(); // Actualiza la lista de departamentos después de eliminar uno
      },
      error: (error) => {
        alert(error.error);
      }
    });
  }
}
