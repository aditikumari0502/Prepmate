
package Prepmate.controller;

import java.util.List;

import Prepmate.entity.Question;
import Prepmate.repository.QuestionRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class QuestionController {

    private final QuestionRepository questionRepository;

    public QuestionController(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @GetMapping("/api/questions")
    public List<Question> getQuestions() {
        return questionRepository.findAll();
    }
}
