package com.exam.fsad.repository;

import com.exam.fsad.model.Mcq;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface McqRepository extends JpaRepository<Mcq, Long> {
    List<Mcq> findByExamId(Long examId);
}
