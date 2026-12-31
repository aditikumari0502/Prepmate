
# PrepMate – Interview Preparation Platform

PrepMate is a full-stack interview preparation platform built with Java, Spring Boot, MySQL and JavaScript. It helps users practise technical and HR interview questions, evaluate their answers, identify weak areas and plan their preparation before an upcoming interview.

## Features

- **Question Practice:** Practise questions from Java, OOP, DBMS, SQL and HR categories.
- **Model Answers:** Review reference answers to understand important concepts.
- **Answer History:** Save and revisit submitted answers.
- **Self-Rating:** Rate your own answers on a scale of 1–5.
- **Weak Question Revision:** Identify questions that need more practice based on your latest self-rating.
- **Interview Countdown:** Set an upcoming interview date and track the remaining days.
- **Preparation Planner:** Calculate daily preparation targets and prioritise weak and unattempted questions.

## Tech Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| MySQL | Relational database |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Maven | Build and dependency management |
| Git & GitHub | Version control |

## Project Structure

```text
PrepMate/
├── src/
│   ├── main/
│   │   ├── java/Prepmate/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── entity/
│   │   │   ├── repository/
│   │   │   └── PrepmateApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── script.js
│   │       │   └── style.css
│   │       ├── application.properties
│   │       └── application.properties.example
│   └── test/
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Java JDK 17 or later
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aditikumari0502/Prepmate.git
cd Prepmate
```

### 2. Create the MySQL database

Open MySQL and execute:

```sql
CREATE DATABASE prepmate;
```

### 3. Configure database connection

Copy the example configuration:

```powershell
Copy-Item .\src\main\resources\application.properties.example .\src\main\resources\application.properties
```

Open `application.properties` and enter your local MySQL username and password.

Do not upload your actual database credentials to GitHub.

### 4. Run the application

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Open PrepMate

Visit:

```text
http://localhost:8080
```

## Database

PrepMate uses MySQL with Spring Data JPA to store questions and answer history, including self-ratings.

## Future Enhancements

- AI-powered answer feedback.
- User authentication and personalised accounts.
- Deployment for public access.

## Author

**Aditi Kumari**

B.Tech – Information Technology

Haldia Institute of Technology

GitHub: [aditikumari0502](https://github.com/aditikumari0502)

LinkedIn: [Aditi Kumari](https://www.linkedin.com/in/aditi-kumari-a5877034a/)

---

If you find this project useful, feel free to explore the repository!
