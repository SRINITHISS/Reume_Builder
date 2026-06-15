package com.example.resumebuilder.controller;

import com.example.resumebuilder.model.Resume;
import com.example.resumebuilder.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:3000")
public class ResumeController {

    @Autowired
    private ResumeService service;

    @GetMapping
    public List<Resume> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getById(@PathVariable String id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PostMapping
    public ResponseEntity<Resume> create(@RequestBody Resume resume) {
        return ResponseEntity.ok(service.create(resume));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resume> update(@PathVariable String id, @RequestBody Resume resume) {
        return ResponseEntity.ok(service.update(id, resume));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}