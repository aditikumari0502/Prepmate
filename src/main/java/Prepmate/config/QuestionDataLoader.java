
package Prepmate.config;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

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

            // ================= JAVA (10) =================

            new Question("Java", "What is the difference between JDK, JRE and JVM?",
                "JVM executes Java bytecode. JRE provides the JVM and libraries required to run Java applications. JDK includes development tools such as the Java compiler."),

            new Question("Java", "What is the difference between == and .equals() in Java?",
                "The == operator compares primitive values or object references. The equals() method compares object contents when appropriately implemented."),

            new Question("Java", "What are constructors in Java?",
                "A constructor initializes an object. It has the same name as the class and no return type. Constructors can be default or parameterized."),

            new Question("Java", "What is the difference between an abstract class and an interface?",
                "An abstract class can contain abstract and concrete methods, constructors and instance variables. An interface defines a contract and can contain abstract, default, static and private methods."),

            new Question("Java", "What is the difference between String, StringBuilder and StringBuffer?",
                "String is immutable. StringBuilder is mutable and not synchronized. StringBuffer is mutable and synchronized."),

            new Question("Java", "What is exception handling in Java?",
                "Exception handling manages runtime errors using try, catch, finally, throw and throws so that a program can handle exceptional situations."),

            new Question("Java", "What is the difference between checked and unchecked exceptions?",
                "Checked exceptions are checked at compile time and must be caught or declared. Unchecked exceptions occur at runtime and extend RuntimeException."),

            new Question("Java", "What is the static keyword in Java?",
                "The static keyword makes a member belong to the class rather than individual objects. It can be used with variables, methods, blocks and nested classes."),

            new Question("Java", "What is the final keyword in Java?",
                "A final variable cannot be reassigned, a final method cannot be overridden, and a final class cannot be extended."),

            new Question("Java", "What are the main features of Java?",
                "Java is object-oriented, platform-independent, robust, secure, multithreaded and supports automatic memory management through garbage collection."),

            // ================= OOP (10) =================

            new Question("OOP", "What are the four pillars of OOP?",
                "The four pillars are Encapsulation, Inheritance, Polymorphism and Abstraction."),

            new Question("OOP", "What is the difference between inheritance and polymorphism?",
                "Inheritance allows a class to acquire properties and methods from another class. Polymorphism allows the same interface or method to have different implementations."),

            new Question("OOP", "What is method overloading and method overriding?",
                "Overloading means multiple methods have the same name but different parameters. Overriding means a subclass provides its own implementation of an inherited method."),

            new Question("OOP", "What is encapsulation?",
                "Encapsulation combines data and methods in a class and restricts direct access to internal data using access modifiers."),

            new Question("OOP", "What is abstraction?",
                "Abstraction hides implementation details and exposes only essential functionality. Java supports abstraction through abstract classes and interfaces."),

            new Question("OOP", "What is the difference between a class and an object?",
                "A class is a blueprint defining properties and behaviours. An object is an instance of a class."),

            new Question("OOP", "What is the difference between an abstract class and a concrete class?",
                "An abstract class cannot be instantiated directly and may contain abstract methods. A concrete class can be instantiated and provides implementations for inherited abstract methods."),

            new Question("OOP", "What is the use of the super keyword?",
                "The super keyword refers to the immediate parent class. It can access parent members and invoke the parent class constructor."),

            new Question("OOP", "What is the difference between association, aggregation and composition?",
                "Association represents a general relationship between objects. Aggregation is a weak whole-part relationship. Composition is a strong whole-part relationship where the part's lifecycle depends on the whole."),

            new Question("OOP", "What is runtime polymorphism in Java?",
                "Runtime polymorphism occurs through method overriding. The method implementation is selected at runtime based on the actual object type."),

            // ================= DBMS (10) =================

            new Question("DBMS", "What is the difference between DBMS and RDBMS?",
                "DBMS manages stored data. RDBMS organizes data into related tables and uses keys and relationships to maintain data integrity."),

            new Question("DBMS", "What are primary keys and foreign keys?",
                "A primary key uniquely identifies each record in a table and cannot be NULL. A foreign key references a key in another or the same table."),

            new Question("DBMS", "Explain database normalization.",
                "Normalization organizes database tables to reduce redundancy and improve data integrity. Common normal forms include 1NF, 2NF and 3NF."),

            new Question("DBMS", "What are the ACID properties of a transaction?",
                "Atomicity ensures all or nothing execution. Consistency maintains valid data. Isolation separates concurrent transactions. Durability ensures committed changes persist."),

            new Question("DBMS", "What is a database transaction?",
                "A transaction is a logical unit of database operations that is executed as a single unit and follows ACID properties."),

            new Question("DBMS", "What is the difference between a primary key and a unique key?",
                "A primary key uniquely identifies rows and cannot contain NULL. A unique constraint prevents duplicate values and its NULL handling depends on the database system."),

            new Question("DBMS", "What is an index in a database?",
                "An index is a data structure that improves data retrieval speed. It can require additional storage and make insert, update and delete operations more expensive."),

            new Question("DBMS", "What is the difference between DELETE, TRUNCATE and DROP?",
                "DELETE removes rows, TRUNCATE removes all rows while retaining the table structure, and DROP removes the table itself."),

            new Question("DBMS", "What is a database schema?",
                "A database schema defines the structure of a database, including tables, columns, relationships and constraints."),

            new Question("DBMS", "What is referential integrity?",
                "Referential integrity ensures that foreign key values correctly reference existing records in the related table or satisfy the defined NULL rules."),

            // ================= SQL (10) =================

            new Question("SQL", "What is the difference between WHERE and HAVING?",
                "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY."),

            new Question("SQL", "Explain the different types of SQL joins.",
                "INNER JOIN returns matching rows. LEFT JOIN returns all left-table rows and matching right-table rows. RIGHT JOIN does the opposite. FULL OUTER JOIN returns matched and unmatched rows from both tables."),

            new Question("SQL", "What is the difference between DELETE, DROP and TRUNCATE?",
                "DELETE removes selected rows and supports WHERE. TRUNCATE removes all rows while retaining the table structure. DROP removes the table and its structure."),

            new Question("SQL", "What is the GROUP BY clause?",
                "GROUP BY groups rows with the same values in specified columns and is commonly used with aggregate functions."),

            new Question("SQL", "What are aggregate functions in SQL?",
                "Aggregate functions perform calculations on multiple rows. Examples include COUNT(), SUM(), AVG(), MIN() and MAX()."),

            new Question("SQL", "What is a subquery in SQL?",
                "A subquery is a query nested inside another SQL query. It can be used in SELECT, FROM or WHERE clauses."),

            new Question("SQL", "What is the difference between UNION and UNION ALL?",
                "UNION combines query results and removes duplicate rows. UNION ALL combines results while retaining duplicates."),

            new Question("SQL", "What is the difference between CHAR and VARCHAR?",
                "CHAR stores fixed-length character data, while VARCHAR stores variable-length character data."),

            new Question("SQL", "What is the difference between a primary key and a foreign key in SQL?",
                "A primary key uniquely identifies a row. A foreign key establishes a relationship by referencing a key in another or the same table."),

            new Question("SQL", "What is the difference between IN and BETWEEN in SQL?",
                "IN checks whether a value matches any value in a specified list. BETWEEN checks whether a value falls within an inclusive range."),

            // ================= HR (10) =================

            new Question("HR", "Tell me about yourself.",
                "Introduce your educational background, technical skills, relevant projects and career interests. Keep the answer structured and relevant to the job."),

            new Question("HR", "Why should we hire you?",
                "Explain how your technical skills, willingness to learn, problem-solving ability and project experience can contribute to the company."),

            new Question("HR", "What are your strengths and weaknesses?",
                "Mention genuine strengths relevant to the role with examples. For a weakness, identify an area you are actively improving."),

            new Question("HR", "Where do you see yourself in five years?",
                "Describe a realistic career goal involving technical growth, greater responsibility and meaningful contributions to the organization."),

            new Question("HR", "Why do you want to join our company?",
                "Connect your interests and career goals with the company's work, opportunities and values. Include genuine research about the company."),

            new Question("HR", "How do you handle pressure and deadlines?",
                "Explain how you prioritize tasks, divide work into smaller steps, manage time and communicate when challenges arise."),

            new Question("HR", "Tell me about a challenging project you worked on.",
                "Describe the project, your responsibility, the challenge you faced, the steps you took and the outcome."),

            new Question("HR", "Are you comfortable working in a team?",
                "Explain how you communicate, share responsibilities, respect different ideas and contribute towards common goals."),

            new Question("HR", "What motivates you?",
                "Discuss genuine motivators such as learning new technologies, solving problems, building useful applications and achieving goals."),

            new Question("HR", "Do you have any questions for us?",
                "Ask relevant questions about the role, team, technologies, learning opportunities or expectations for the position.")
        );

        Map<String, Question> existingByText = new HashMap<>();

        for (Question existing : questionRepository.findAll()) {
            existingByText.put(existing.getText(), existing);
        }

        int inserted = 0;
        int updated = 0;

        for (Question seed : questions) {

            Question existing = existingByText.get(seed.getText());

            if (existing == null) {
                questionRepository.save(seed);
                inserted++;
            } else {
                existing.setCategory(seed.getCategory());
                existing.setModelAnswer(seed.getModelAnswer());
                questionRepository.save(existing);
                updated++;
            }
        }

        System.out.println("==================================");
        System.out.println("PrepMate question bank initialized");
        System.out.println("Target questions: " + questions.size());
        System.out.println("New questions inserted: " + inserted);
        System.out.println("Existing questions updated: " + updated);
        System.out.println("Total questions in database: " + questionRepository.count());
        System.out.println("==================================");
    }
}
