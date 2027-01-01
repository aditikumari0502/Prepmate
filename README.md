# PrepMate – Interview Preparation Platform

PrepMate is a full-stack interview preparation platform built using Java, Spring Boot, MySQL and JavaScript. It helps users practise interview questions, review model answers, track their answer history, identify weak areas and plan preparation before an upcoming interview.

## Features

- **50 Interview Questions:** 10 questions each across Java, OOP, DBMS, SQL and HR.
- **Question Practice:** Browse and practise questions by category.
- **Model Answers:** Review reference answers for interview preparation.
- **Answer History:** Save and revisit submitted answers.
- **Self-Rating:** Rate your answers on a scale of 1–5.
- **Weak Question Revision:** Identify questions needing more practice based on the latest self-rating.
- **Interview Countdown:** Track the days remaining before an upcoming interview.
- **Preparation Planner:** Calculate daily preparation targets and prioritise weak and unattempted questions.

## Tech Stack

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- HTML5, CSS3 and JavaScript
- Maven
- Git and GitHub

## Getting Started

### Prerequisites
- Java JDK 17 or later
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aditikumari0502/Prepmate.git
cd Prepmate
```

### 2. Create the database

```sql
CREATE DATABASE prepmate;
```

### 3. Configure database credentials

Copy the example configuration:

```powershell
Copy-Item .\src\main\resources\application.properties.example .\src\main\resources\application.properties
```

Update the MySQL username and password in `application.properties`.

Keep your actual database credentials private. Never commit this file.

### 4. Run the application

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Open the application

Visit:

http://localhost:8080

## Future Enhancements

- AI-powered answer feedback.
- User authentication and personalised accounts.
- Deployment for public access.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Question Practice
![Question Practice](screenshots/practice.png)

### Answer History
![Answer History](screenshots/history.png)

### Weak Questions
![Weak Questions](screenshots/weak-questions.png)

### Interview Countdown and Preparation Planner
![Interview Planner](screenshots/interview-planner.png)

## Author

**Aditi Kumari**  
B.Tech – Information Technology  
Haldia Institute of Technology

- GitHub: https://github.com/aditikumari0502
- LinkedIn: https://www.linkedin.com/in/aditi-kumari-a5877034a/
