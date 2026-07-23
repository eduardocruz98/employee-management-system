import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Departamento } from '../models/departamento.model';

@Injectable({
  providedIn: 'root',
})
export class DepartamentoService{
  private urlBase = 'http://localhost:8080/employe-app/departamentos';
  private clienteHttp = inject(HttpClient);

  obtenerDepartamentosLista(): Observable<Departamento[]> {
    return this.clienteHttp.get<Departamento[]>(this.urlBase);
  }

  agregarDepartamento(departamento: Departamento): Observable<Departamento> {
    return this.clienteHttp.post<Departamento>(this.urlBase, departamento);
  }

  obtenerDepartamentoPorId(id: number): Observable<Departamento> {
    return this.clienteHttp.get<Departamento>(`${this.urlBase}/${id}`);
  }

  editarDepartamentoPorId(id: number, departamento: Departamento): Observable<Departamento> {   
    return this.clienteHttp.put<Departamento>(`${this.urlBase}/${id}`, departamento);
  }

  eliminarDepartamento(id: number): Observable<void>{
    return this.clienteHttp.delete<void>(`${this.urlBase}/${id}`);
  }
  
}
