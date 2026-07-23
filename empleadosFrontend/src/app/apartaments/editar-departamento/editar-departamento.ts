import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Departamento } from '../../models/departamento.model';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartamentoService } from '../../services/departamento';

@Component({
  selector: 'app-editar-departamento',
  imports: [FormsModule],
  templateUrl: './editar-departamento.html',
})
export class EditarDepartamento {
  departamento: Departamento = new Departamento();

  private id !: number;
  private enrutador = inject(Router);
  private ruta = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private departamentoServicio = inject(DepartamentoService);

  ngOnInit() {
    this.id = this.ruta.snapshot.params['id'];
    this.departamentoServicio.obtenerDepartamentoPorId(this.id).subscribe({
      next: (datos) => {
        console.log('Departamento obtenido: ', datos);
        this.departamento = datos;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener el departamento: ', error);
      }
    });
  }
  onSubmit() {
    this.guardarDepartamento();
  }

  private guardarDepartamento(): void {
    this.departamentoServicio.editarDepartamentoPorId(this.id, this.departamento).subscribe({
      next: (datos) => { this.irDepartamentoLista(); },
      error: (error) => {
        console.error('Error al actualizar el departamento: ', error);
      } 
    });
  }
  
  private irDepartamentoLista(): void {
    this.enrutador.navigate(['/agregar-departamento']);
  }
}
