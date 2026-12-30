
package Prepmate.controller;

import java.time.LocalDateTime;
import java.util.List;

import Prepmate.entity.Answer;
import Prepmate.entity.Question;
import Prepmate.repository.AnswerRepository;
import Prepmate.repository.QuestionRepository;

import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/answers")
public class AnswerController {

    private final AnswerRepository answerRepository;
    private final QuestionRepository questionRepository;

    public AnswerController(
            AnswerRepository answerRepository,
            QuestionRepository questionRepository) {

        this.answerRepository = answerRepository;
        this.questionRepository = questionRepository;
    }

    // Save a submitted answer
    @PostMapping
    public AnswerResponse submitAnswer(@RequestBody AnswerRequest request) {

        if (request.questionId() == null ||
                request.answerText() == null ||
                request.answerText().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Question ID and answer text are required");
        }

        Question question = questionRepository.findById(request.questionId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Question not found"));

        Answer answer = new Answer(question, request.answerText());

        Answer savedAnswer = answerRepository.save(answer);

        return new AnswerResponse(
                savedAnswer.getId(),
                question.getId(),
                savedAnswer.getAnswerText(),
                savedAnswer.getSubmittedAt(),
                savedAnswer.getSelfRating()
        );
    }

    // Retrieve all submitted answers
    @GetMapping
    @Transactional(readOnly = true)
    public List<AnswerResponse> getAllAnswers() {

        return answerRepository.findAll()
                .stream()
                .map(answer -> new AnswerResponse(
                        answer.getId(),
                        answer.getQuestion().getId(),
                        answer.getAnswerText(),
                        answer.getSubmittedAt(),
                        answer.getSelfRating()
                ))
                .toList();
    }

    // Update self-rating for an existing answer
    @PatchMapping("/{id}/rating")
    public AnswerResponse updateRating(
            @PathVariable Long id,
            @RequestBody RatingRequest request) {

        if (request.selfRating() == null ||
                request.selfRating() < 1 ||
                request.selfRating() > 5) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Rating must be between 1 and 5");
        }

        Answer answer = answerRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Answer not found"));

        answer.setSelfRating(request.selfRating());

        Answer savedAnswer = answerRepository.save(answer);

        return new AnswerResponse(
                savedAnswer.getId(),
                savedAnswer.getQuestion().getId(),
                savedAnswer.getAnswerText(),
                savedAnswer.getSubmittedAt(),
                savedAnswer.getSelfRating()
        );
    }

    // Request data
    public record AnswerRequest(Long questionId, String answerText) {
    }

    public record RatingRequest(Integer selfRating) {
    }

    // Response data
    public record AnswerResponse(
            Long id,
            Long questionId,
            String answerText,
            LocalDateTime submittedAt,
            Integer selfRating) {
    }
}
