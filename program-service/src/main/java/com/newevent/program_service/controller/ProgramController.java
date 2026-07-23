package com.newevent.program_service.controller;

import com.newevent.program_service.entity.Program;
import com.newevent.program_service.service.ProgramService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/programs")
@CrossOrigin(origins = "*")
public class ProgramController {

    @Autowired
    private ProgramService service;

    @GetMapping
    public List<Program> getAllPrograms() {
        return service.getAllPrograms();
    }

    @GetMapping("/{id}")
    public Optional<Program> getProgramById(@PathVariable Long id) {
        return service.getProgramById(id);
    }

    @PostMapping
    public Program createProgram(@RequestBody Program program) {
        return service.saveProgram(program);
    }

    @PutMapping("/{id}")
    public Program updateProgram(@PathVariable Long id,
                                 @RequestBody Program program) {
        return service.updateProgram(id, program);
    }

    @DeleteMapping("/{id}")
    public void deleteProgram(@PathVariable Long id) {
        service.deleteProgram(id);
    }
}
