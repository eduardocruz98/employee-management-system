# Sistema de Gestión de Empleados

## Descripción

Sistema de Gestión de Empleados es una aplicación web Full Stack desarrollada para administrar la información de los empleados de una organización. 
La aplicación permite realizar operaciones CRUD (Crear, Consultar, Actualizar y Eliminar), así como gestionar la relación entre empleados y departamentos 
mediante una arquitectura basada en Spring Boot y Angular.

Este proyecto fue desarrollado con el objetivo de fortalecer conocimientos en el desarrollo de aplicaciones empresariales utilizando Java, Spring Boot, Hibernate, 
MySQL y Angular, aplicando buenas prácticas de desarrollo y una arquitectura por capas.

---

## Tecnologías utilizadas

### Backend

* Java 21
* Spring Boot
* Spring Data JPA
* Hibernate
* MySQL
* Maven
* Jakarta Validation
* API REST

### Frontend

* Angular 21
* TypeScript
* RxJS
* Angular HttpClient
* Bootstrap 5

### Herramientas

* IntelliJ IDEA
* Visual Studio Code
* Git
* GitHub
* Postman

---

## Funcionalidades

* Gestión de empleados (Crear, Consultar, Actualizar y Eliminar).
* Gestión de departamentos.
* Asociación de empleados con departamentos mediante relaciones JPA (@ManyToOne).
* Consumo de una API REST desde Angular.
* Validación de datos en el backend y frontend.
* Interfaz responsiva utilizando Bootstrap.
* Persistencia de datos en MySQL.
* Arquitectura en capas (Controller, Service y Repository).

---

## Conceptos implementados en el Backend

* Desarrollo de API REST con Spring Boot.
* Inyección de dependencias.
* Persistencia de datos con Spring Data JPA.
* Mapeo objeto-relacional mediante Hibernate.
* Relaciones entre entidades con JPA (@ManyToOne y @OneToMany).
* Validaciones utilizando Jakarta Validation.
* Patrón Repository.
* Capa de servicios (Service Layer).
* Arquitectura Controller-Service-Repository.

---

## Conceptos implementados en el Frontend

* Componentes de Angular.
* Servicios para consumo de APIs.
* HttpClient.
* Formularios Reactivos (Reactive Forms).
* Validación de formularios.
* Modelos en TypeScript.
* Observables con RxJS.
* Diseño responsivo con Bootstrap.

---

## Base de datos

La aplicación utiliza MySQL como sistema gestor de base de datos relacional.

Las principales entidades del sistema son:

* Empleado
* Departamento

Ambas entidades se encuentran relacionadas mediante Hibernate y Spring Data JPA para mantener la integridad de la información.
