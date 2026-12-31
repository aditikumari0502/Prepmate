
# PrepMate – Interview Preparation Platform

PrepMate is a full-stack interview preparation platform built using Java, Spring Boot, MySQL and JavaScript. It helps users practise technical and HR interview questions, evaluate their answers, identify weak areas and plan their preparation before an upcoming interview.

## Features

- **Question Practice:** Practise Java, OOP, DBMS, SQL and HR questions.
- **Model Answers:** Review reference answers.
- **Answer History:** Save and revisit submitted answers.
- **Self-Rating:** Rate answers on a scale of 1–5.
- **Weak Question Revision:** Identify questions that need more practice based on the latest self-rating.
- **Interview Countdown:** Track the days remaining before an upcoming interview.
- **Preparation Planner:** Calculate daily preparation targets and prioritise weak and unattempted questions.

## Screenshots

### Dashboard
![PrepMate Dashboard](screenshots/dashboard.png)

### Question Practice
![Question Practice](screenshots/practice.png)

### Answer History
![Answer History](screenshots/history.png)

### Weak Questions
![Weak Questions](screenshots/weak-questions.png)

### Interview Countdown and Preparation Planner
![Interview Planner](screenshots/interview-planner.png)

## Tech Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| MySQL | Relational database |
| HTML5 | Frontend structure |
| CSS3 | Styling |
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
├── screenshots/
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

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

### 2. Create the MySQL database

```sql
CREATE DATABASE prepmate;
```

### 3. Configure the database connection

Copy the example configuration:

```powershell
Copy-Item .\src\main\resources\application.properties.example .\src\main\resources\application.properties
```

Update the MySQL username and password in `application.properties` to match your local setup.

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

## Author

**Aditi Kumari**

B.Tech – Information Technology  
Haldia Institute of Technology

- GitHub: [aditikumari0502](https://github.com/aditikumari0502)
- LinkedIn: [Aditi Kumari](https://www.linkedin.com/in/aditi-kumari-a5877034a/)

---

If you find this project useful, feel free to explore the repository!
