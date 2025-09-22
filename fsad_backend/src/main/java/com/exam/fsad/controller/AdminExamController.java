package com.exam.fsad.controller;

import com.exam.fsad.model.Exam;
import com.exam.fsad.model.Mcq;
import com.exam.fsad.repository.ExamRepository;
import com.exam.fsad.repository.McqRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/exams")
@CrossOrigin(origins = "*")
public class AdminExamController {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private McqRepository mcqRepository;

    @GetMapping
    public ResponseEntity<List<Exam>> getAllExams() {
        return ResponseEntity.ok(examRepository.findAll());
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getExamCount() {
        return ResponseEntity.ok(examRepository.count());
    }

    @GetMapping("/{examId}/mcqs")
    public ResponseEntity<List<Mcq>> getMcqsForExam(@PathVariable Long examId) {
        return ResponseEntity.ok(mcqRepository.findByExamId(examId));
    }
}