import { Departamento } from "./departamento.model";

export class Empleado {
    idEmpleado !: number;
    nombre !: string;
    apellido !: string;
    correo !: string;
    telefono !: string;
    salario !: number;
    departamento !: Departamento;   
}
