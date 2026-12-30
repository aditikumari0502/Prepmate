

package Prepmate.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category;

    private String text;

    @Column(columnDefinition = "TEXT")
    private String modelAnswer;

    public Question() {
    }

    public Question(String category, String text, String modelAnswer) {
        this.category = category;
        this.text = text;
        this.modelAnswer = modelAnswer;
    }

    public Long getId() {
        return id;
    }

    public String getCategory() {
        return category;
    }

    public String getText() {
        return text;
    }

    public String getModelAnswer() {
        return modelAnswer;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setText(String text) {
        this.text = text;
    }

    public void setModelAnswer(String modelAnswer) {
        this.modelAnswer = modelAnswer;
    }
}
