package ec.empleados.controlador;

import ec.empleados.modelo.Empleado;
import ec.empleados.servicio.EmpleadoServicio;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("employe-app") //http://localhost:8080/employe-app
@CrossOrigin(origins = "http://localhost:4200")
public class EmpleadoControlador {
    private static final Logger logger = LoggerFactory.getLogger(EmpleadoControlador.class);

    @Autowired
    private EmpleadoServicio empleadoServicio;

    @GetMapping
    public List<Empleado> obtenerEmpleados(){
        List<Empleado> empleados = this.empleadoServicio.listarEmpleados();
        logger.info("Productos obtenidos: ");
        empleados.forEach(empleado -> logger.info(empleado.toString()));
        return empleados;
    }

    @GetMapping("/id/{id}") // http://localhost:8080/employe-app/id/{id}
    public Empleado buscarEmpleadoPorId(@PathVariable  Integer id){
        return empleadoServicio.buscarEmpleadoPorId(id);
    }

    @GetMapping("/nombre/{nombre}") // http://localhost:8080/employe-app/nombre/{nombre}
    public List<Empleado> buscarEmpleadoPorNombre(@PathVariable String nombre){
        return empleadoServicio.buscarEmpleadosPorNombre(nombre);
    }

    @GetMapping("/departamento/{departamento}") // http://localhost:8080/employe-app/departamento/{departamento}
    public List<Empleado> buscarPorDepartamento(@PathVariable String departamento){
        return empleadoServicio.buscarPorDepartamento(departamento);
    }

    @PostMapping
    public Empleado guardarEmpleado(@Valid @RequestBody Empleado empleado){
        return empleadoServicio.guardarEmpleado(empleado);
    }

    @PutMapping("/id/{id}")
    public ResponseEntity<Empleado> actualizarEmpleado(
            @PathVariable Integer id,
            @Valid @RequestBody Empleado empleadoRecibido) {

        Empleado empleado = this.empleadoServicio.buscarEmpleadoPorId(id);

        if (empleado == null) {
            return ResponseEntity.notFound().build();
        }

        empleado.setNombre(empleadoRecibido.getNombre());
        empleado.setApellido(empleadoRecibido.getApellido());
        empleado.setCorreo(empleadoRecibido.getCorreo());
        empleado.setTelefono(empleadoRecibido.getTelefono());
        empleado.setSalario(empleadoRecibido.getSalario());
        empleado.setDepartamento(empleadoRecibido.getDepartamento());

        this.empleadoServicio.guardarEmpleado(empleado);

        return ResponseEntity.ok(empleado);
    }

    @DeleteMapping("/id/{id}")
    public void eliminarEmpleado(@PathVariable Integer id){
        empleadoServicio.eliminarEmpleadoPorId(id);
    }
}
