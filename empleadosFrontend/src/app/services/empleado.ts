import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleado.model';

@Injectable({
  providedIn: 'root',
})

export class EmpleadoService {
  private urlBase = 'http://localhost:8080/employe-app';
  private clienteHttp = inject(HttpClient);

  obtenerEmpleadosLista(): Observable<Empleado[]> {
    return this.clienteHttp.get<Empleado[]>(this.urlBase);
  }

  agregarEmpleado(empleado: Empleado): Observable<Empleado> {
    return this.clienteHttp.post<Empleado>(this.urlBase, empleado);
  }

  obtenerEmpleadoPorId(id: number): Observable<Empleado> {
    return this.clienteHttp.get<Empleado>(`${this.urlBase}/id/${id}`);
  }

  editarEmpleadoPorId(id: number, empleado: Empleado): Observable<Empleado> {
    return this.clienteHttp.put<Empleado>(`${this.urlBase}/id/${id}`, empleado);
  }

  eliminarEmpleado(id: number): Observable<void> {
    return this.clienteHttp.delete<void>(`${this.urlBase}/id/${id}`);
  }
}
