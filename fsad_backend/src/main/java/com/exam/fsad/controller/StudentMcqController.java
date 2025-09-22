package com.exam.fsad.controller;

import com.exam.fsad.model.Mcq;
import com.exam.fsad.repository.McqRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/student/mcqs")
@CrossOrigin(origins = "*")
public class StudentMcqController {

    @Autowired
    private McqRepository mcqRepository;

    @GetMapping
    public ResponseEntity<List<Mcq>> getAllMcqs() {
        return ResponseEntity.ok(mcqRepository.findAll());
    }
}
