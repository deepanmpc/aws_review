package com.exam.fsad;

import com.exam.fsad.model.Exam;
import com.exam.fsad.model.ExamSchedule;
import com.exam.fsad.model.Mcq;
import com.exam.fsad.model.PracticeQuestion;
import com.exam.fsad.model.RegisteredUser;
import com.exam.fsad.repository.ExamRepository;
import com.exam.fsad.repository.ExamScheduleRepository;
import com.exam.fsad.repository.McqRepository;
import com.exam.fsad.repository.PracticeQuestionRepository;
import com.exam.fsad.repository.RegisteredUserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.Arrays;

@SpringBootApplication
public class FsadApplication {

	public static void main(String[] args) {
		SpringApplication.run(FsadApplication.class, args);
	}

	@Bean
	CommandLineRunner init(PracticeQuestionRepository practiceQuestionRepository, ExamScheduleRepository examScheduleRepository, ExamRepository examRepository, McqRepository mcqRepository, RegisteredUserRepository registeredUserRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			if (practiceQuestionRepository.count() == 0) {
				practiceQuestionRepository.save(new PracticeQuestion("Math", "Midterm", "https://www.selfstudys.com/advance-pdf-viewer/cbse-sample-paper/english/12th/mathematics/mathematics-cbse-model-question-papers-2025-with-marking-scheme/1117023"));
				practiceQuestionRepository.save(new PracticeQuestion("Math", "Final", "https://www.selfstudys.com/advance-pdf-viewer/cbse-sample-paper/english/12th/mathematics/mathematics-2025-set-2/1119312"));
				practiceQuestionRepository.save(new PracticeQuestion("History", "Midterm", "https://www.selfstudys.com/advance-pdf-viewer/cbse-sample-paper/english/12th/history/history-cbse-model-question-papers-2025-with-marking-scheme/1117012"));
			}

			if (examScheduleRepository.count() == 0) {
				examScheduleRepository.save(new ExamSchedule("Math 101 Final Exam", "Math 101", "Final exam for Math 101 covering Algebra and Geometry.", LocalDate.of(2025, 5, 15)));
				examScheduleRepository.save(new ExamSchedule("History 202 Midterm Exam", "History 202", "Midterm exam for History 202 covering World War II.", LocalDate.of(2025, 5, 20)));
				examScheduleRepository.save(new ExamSchedule("Computer Science 301 Practical Exam", "Computer Science 301", "Practical exam for CS 301 on Data Structures and Algorithms.", LocalDate.of(2025, 5, 25)));
			}

			if (examRepository.count() == 0) {
				Exam mathExam = new Exam();
				mathExam.setName("Math 101");
				mathExam.setDescription("Basic algebra and geometry");
				mathExam.setTotalMarks(100);
				examRepository.save(mathExam);

				Mcq mathMcq1 = new Mcq("What is 2 + 2?", Arrays.asList("3", "4", "5", "6"), "4", 10, mathExam);
				Mcq mathMcq2 = new Mcq("What is the area of a circle with radius 1?", Arrays.asList("pi", "2*pi", "3*pi", "4*pi"), "pi", 10, mathExam);
				mcqRepository.saveAll(Arrays.asList(mathMcq1, mathMcq2));

				Exam historyExam = new Exam();
				historyExam.setName("History 202");
				historyExam.setDescription("World War II");
				historyExam.setTotalMarks(100);
				examRepository.save(historyExam);

				Mcq historyMcq1 = new Mcq("When did World War II start?", Arrays.asList("1938", "1939", "1940", "1941"), "1939", 10, historyExam);
				Mcq historyMcq2 = new Mcq("Who was the Prime Minister of the UK during World War II?", Arrays.asList("Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"), "Winston Churchill", 10, historyExam);
				mcqRepository.saveAll(Arrays.asList(historyMcq1, historyMcq2));
			}

			if (registeredUserRepository.findByEmail("admin@example.com").isEmpty()) {
				RegisteredUser adminUser = new RegisteredUser();
				adminUser.setName("Admin");
				adminUser.setLastName("User");
				adminUser.setPhone("1234567890");
				adminUser.setEmail("admin@example.com");
				adminUser.setPassword(passwordEncoder.encode("admin"));
				adminUser.setRole("admin");
				registeredUserRepository.save(adminUser);
			}
		};
	}

}
