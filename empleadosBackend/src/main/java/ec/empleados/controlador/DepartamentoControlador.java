package ec.empleados.controlador;

import ec.empleados.modelo.Departamento;
import ec.empleados.servicio.DepartamentoServicio;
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
public class DepartamentoControlador {
    private static final Logger logger = LoggerFactory.getLogger(DepartamentoControlador.class);

    @Autowired
    private DepartamentoServicio departamentoServicio;

    @GetMapping("/departamentos") //http://localhost:8080/employe-app/departamentos
    public List<Departamento> obtenerDepartamentos(){
        List<Departamento> departamentos = this.departamentoServicio.listarDepartamentos();
        logger.info("Departamentos obtenidos");
        departamentos.forEach(departamento -> logger.info(departamento.toString()));
        return departamentos;
    }

    @GetMapping("/departamentos/{id}")
    public Departamento buscarDepartamentoPorId(@PathVariable Integer id ){
        return departamentoServicio.buscarDepartamentoPorId(id);
    }

    @PostMapping("/departamentos")
    public Departamento guardarDepartamento(@Valid @RequestBody Departamento departamento){
        return departamentoServicio.agregarDepartamento(departamento);
    }

    @PutMapping("/departamentos/{id}")
    public ResponseEntity<Departamento> actualizarDepartamento(
            @PathVariable Integer id,
            @Valid @RequestBody Departamento departamentoRecibido){
        Departamento departamento = this.departamentoServicio.buscarDepartamentoPorId(id);
        if (departamento == null) {
            return ResponseEntity.notFound().build();
        }
        departamento.setNombre(departamentoRecibido.getNombre());
        this.departamentoServicio.agregarDepartamento(departamento);

        return ResponseEntity.ok(departamento);
    }

    @DeleteMapping("/departamentos/{id}")
    public ResponseEntity<?> eliminarDepartamento(
            @PathVariable Integer id){

        try{
            departamentoServicio.eliminarDepartamentoPorId(id);
            return ResponseEntity.ok().build();
        }
        catch(Exception e){
            return ResponseEntity.badRequest()
                    .body("No se puede eliminar el departamento porque tiene empleados asignados");
        }
    }
}
