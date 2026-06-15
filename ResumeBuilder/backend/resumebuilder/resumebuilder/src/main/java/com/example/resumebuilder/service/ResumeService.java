package com.example.resumebuilder.service;

import com.example.resumebuilder.model.Resume;
import com.example.resumebuilder.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository repository;

    public List<Resume> getAll() {
        return repository.findAll();
    }

    public Resume getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found: " + id));
    }

    public Resume create(Resume resume) {
        return repository.save(resume);
    }

    public Resume update(String id, Resume resume) {
        if (!repository.existsById(id))
            throw new RuntimeException("Resume not found: " + id);
        resume.setId(id);
        return repository.save(resume);
    }

    public void delete(String id) {
        repository.deleteById(id);
    }
}