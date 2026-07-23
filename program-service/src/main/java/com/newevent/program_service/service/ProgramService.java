package com.newevent.program_service.service;

import com.newevent.program_service.entity.Program;
import com.newevent.program_service.repository.ProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProgramService {

    @Autowired
    private ProgramRepository repository;

    public List<Program> getAllPrograms() {
        return repository.findAll();
    }

    public Optional<Program> getProgramById(Long id) {
        return repository.findById(id);
    }

    public Program saveProgram(Program program) {
        return repository.save(program);
    }

    public Program updateProgram(Long id, Program program) {
        program.setId(id);
        return repository.save(program);
    }

    public void deleteProgram(Long id) {
        repository.deleteById(id);
    }
}
