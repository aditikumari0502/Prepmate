
package Prepmate.config;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import Prepmate.entity.Question;
import Prepmate.repository.QuestionRepository;

@Component
public class QuestionDataLoader implements CommandLineRunner {

    private final QuestionRepository questionRepository;

    public QuestionDataLoader(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @Override
    public void run(String... args) {

        List<Question> questions = List.of(

            // Java
            new Question("Java", "What is the difference between JDK, JRE and JVM?",
                "JVM executes Java bytecode. JRE provides the JVM and libraries required to run Java applications. JDK includes the JRE and development tools such as the Java compiler."),

            new Question("Java", "What is the difference between == and .equals() in Java?",
                "The == operator compares primitive values or object references. The equals() method compares object contents when appropriately implemented by the class."),

            new Question("Java", "What are constructors in Java?",
                "A constructor is a special member of a class used to initialize objects. It has the same name as the class and no return type. Constructors can be default or parameterized."),

            // OOP
            new Question("OOP", "What are the four pillars of OOP?",
                "The four pillars are Encapsulation, Inheritance, Polymorphism and Abstraction. They help organize code, protect data, reuse functionality and hide implementation details."),

            new Question("OOP", "What is the difference between inheritance and polymorphism?",
                "Inheritance allows one class to acquire properties and methods from another class. Polymorphism allows the same interface or method to have different implementations."),

            new Question("OOP", "What is method overloading and method overriding?",
                "Overloading means multiple methods have the same name but different parameters. Overriding means a subclass provides its own implementation of an inherited method."),

            // DBMS
            new Question("DBMS", "What is the difference between DBMS and RDBMS?",
                "DBMS manages stored data. RDBMS is a type of DBMS that organizes data into related tables and uses keys and relationships to maintain data integrity."),

            new Question("DBMS", "What are primary keys and foreign keys?",
                "A primary key uniquely identifies each record in a table and cannot be NULL. A foreign key references a key in another or the same table to maintain referential integrity."),

            new Question("DBMS", "Explain database normalization.",
                "Normalization organizes database tables to reduce redundancy and improve data integrity. Common normal forms include 1NF, 2NF and 3NF."),

            // SQL
            new Question("SQL", "What is the difference between WHERE and HAVING?",
                "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY and can filter using aggregate conditions."),

            new Question("SQL", "Explain the different types of SQL joins.",
                "INNER JOIN returns matching rows from both tables. LEFT JOIN returns all left-table rows and matching right-table rows. RIGHT JOIN does the opposite. FULL OUTER JOIN returns matched and unmatched rows from both tables."),

            new Question("SQL", "What is the difference between DELETE, DROP and TRUNCATE?",
                "DELETE removes selected rows and supports WHERE. TRUNCATE removes all rows while retaining the table structure. DROP removes the entire table and its structure."),

            // HR
            new Question("HR", "Tell me about yourself.",
                "Introduce your educational background, technical skills, relevant projects and career interests. Keep the answer structured, confident and relevant to the job."),

            new Question("HR", "Why should we hire you?",
                "Explain how your technical skills, willingness to learn, problem-solving ability and project experience can contribute to the company. Support your points with genuine examples."),

            new Question("HR", "What are your strengths and weaknesses?",
                "Mention genuine strengths relevant to the role with examples. For a weakness, identify an area you are actively improving and explain the steps you are taking.")
        );

        if (questionRepository.count() == 0) {

            questionRepository.saveAll(questions);

            System.out.println("15 PrepMate questions inserted with model answers!");

        } else {

            List<Question> existingQuestions = questionRepository.findAll();

            for (Question existing : existingQuestions) {

                for (Question updated : questions) {

                    if (existing.getText().equals(updated.getText())) {
                        existing.setModelAnswer(updated.getModelAnswer());
                        break;
                    }
                }
            }

            questionRepository.saveAll(existingQuestions);

            System.out.println("PrepMate model answers updated!");
        }
    }
}
