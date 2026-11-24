# AI PLACEMENT READINESS TRACKER

## College Project Report

**Project Title:** AI Placement Readiness Tracker

**Project Type:** Web-Based Application with Artificial Intelligence

**Technologies:** HTML, CSS, JavaScript, Python, Flask, SQLite, Ollama, Llama 3.2 (3B)

---

## 1. ABSTRACT

The AI Placement Readiness Tracker is a web-based application designed to help students evaluate their readiness for campus placement opportunities.

Many students face difficulties in identifying their strengths and weaknesses during placement preparation. This project provides a simple and effective solution by analyzing four important skills: Programming, Communication, Problem Solving, and Technical Knowledge.

Students enter their names and rate their skills on a scale of 1 to 10. The system validates these inputs, calculates an overall placement readiness score, and determines a readiness level.

The application integrates the Ollama AI platform with the Llama 3.2 (3B) language model to generate personalized feedback and practical improvement recommendations.

A Flask backend processes student assessments, while an SQLite database stores assessment records for future reference. The frontend is developed using HTML, CSS, and JavaScript.

The system also allows users to view previous assessment history, making it easier to review earlier evaluations.

The main objective of this project is to provide students with an accessible, AI-assisted tool for understanding their placement preparation levels and identifying areas for improvement.

**Keywords:** Artificial Intelligence, Placement Readiness, Student Assessment, Flask, SQLite, Ollama, Llama 3.2.

## 2. INTRODUCTION

### 2.1 Background

Campus placement is an important stage in a student's academic and professional journey. Students need various technical and interpersonal skills to succeed in recruitment processes conducted by companies.

However, many students find it difficult to evaluate their current preparation levels and identify the skills they need to improve.

Artificial Intelligence (AI) can help address this challenge by providing personalized feedback and recommendations based on individual performance.

The AI Placement Readiness Tracker is developed to help students assess their placement preparation through a simple web-based platform.

### 2.2 About the Project

The AI Placement Readiness Tracker is an AI-assisted student assessment application developed using HTML, CSS, JavaScript, Python, Flask, SQLite, and Ollama.

The application evaluates four important placement-related skills:

1. Programming
2. Communication
3. Problem Solving
4. Technical Knowledge

Students enter their skill ratings on a scale of 1 to 10. The application calculates an overall readiness score and displays a readiness level based on the submitted ratings.

The Ollama Llama 3.2 (3B) AI model analyzes the skill ratings and generates personalized improvement suggestions.

The system also stores assessment records in an SQLite database and allows students to view previous assessments.

### 2.3 Purpose of the Project

The primary purpose of this project is to provide students with an accessible platform for evaluating their placement readiness.

The application aims to:

- Help students understand their current skill levels.
- Identify strengths and areas requiring improvement.
- Generate personalized AI-based recommendations.
- Support better placement preparation planning.
- Maintain a history of previous assessments.

### 2.4 Scope of the Project

The application is designed primarily for students preparing for campus placements and entry-level job opportunities.

It provides a self-assessment system, readiness score calculation, personalized AI feedback, and assessment history.

The system currently uses student-provided skill ratings rather than independently testing students' abilities. Therefore, the readiness score is a preparation indicator, not a guaranteed prediction of placement success.

Future improvements may include mock interviews, coding assessments, resume analysis, and student performance tracking.

## 3. PROBLEM STATEMENT

### 3.1 Existing Problem

Campus placement preparation is an important challenge for students pursuing higher education.

Many students are unsure whether they possess the technical knowledge, communication abilities, programming skills, and problem-solving capabilities required for placement interviews.

Traditional placement preparation methods often depend on classroom learning, manual assessments, and general guidance from teachers or placement coordinators.

These approaches may not provide immediate and personalized feedback to every student.

As a result, students may face several difficulties:

- Lack of awareness about their placement preparation level.
- Difficulty identifying individual strengths and weaknesses.
- Limited access to personalized career preparation guidance.
- Lack of immediate feedback on skill assessments.
- Difficulty reviewing previous assessment records.
- Uncertainty about which skills to prioritize.

### 3.2 Proposed Solution
The AI Placement Readiness Tracker addresses these challenges by providing a web-based self-assessment platform.

The proposed system allows students to evaluate four important placement-related skills:

1. Programming

2. Communication

3. Problem Solving

4. Technical Knowledge

Students enter their skill ratings on a scale of 1 to 10.

The system calculates an overall placement readiness score and determines a readiness level.

The application uses Ollama with the Llama 3.2 (3B) AI model to generate personalized feedback and practical recommendations.

Student assessment records are stored in an SQLite database, allowing users to view previous evaluations.

3.3 Advantages of the Proposed System

The proposed application provides several advantages:

Easy to Use: Students can evaluate their skills through a simple web interface.

Automatic Calculation: The system calculates placement readiness scores automatically.

AI-Based Feedback: Students receive personalized suggestions for improving their preparation.

Immediate Results: Assessment scores are displayed after submission.

Assessment History: Previous assessment records can be viewed.

Local AI Processing: Ollama allows the AI model to run locally without requiring a cloud AI API for feedback generation.

Accessibility: The application can be used through a web browser when the required local services are running.

### 3.4 Limitations of the Existing Implementation

Although the application provides useful preparation guidance, it has some limitations:

Skill scores are based on student self-assessment.

The system does not currently conduct coding tests or mock interviews.

Readiness scores do not guarantee placement success.

The application requires the Flask backend and Ollama service to be running.

Student authentication is not currently implemented.

These limitations can be addressed through future enhancements.

## 4. PROJECT OBJECTIVES

### 4.1 Main Objective

The primary objective of the AI Placement Readiness Tracker is to develop an AI-assisted web application that helps students evaluate their placement preparation and identify areas requiring improvement.

The application provides a simple self-assessment system, automatic readiness score calculation, personalized AI feedback, and assessment history.

### 4.2 Specific Objectives

1. Student Skill Assessment

To provide a user-friendly platform where students can evaluate their Programming, Communication, Problem Solving, and Technical Knowledge skills on a scale of 1 to 10.

2. Automatic Readiness Score Calculation

To calculate an overall placement readiness score based on the four skill ratings submitted by the student.

3. Placement Readiness Classification

To categorize students into readiness levels based on their calculated assessment scores.

4. AI-Powered Personalized Feedback

To integrate the Ollama Llama 3.2 (3B) model for generating personalized feedback, identifying strengths and weaknesses, and recommending practical improvement activities.

5. Student Assessment History

To store assessment information in an SQLite database and allow students to view previous assessment records.

6. User-Friendly Web Interface

To develop a responsive and easy-to-understand frontend using HTML, CSS, and JavaScript.

7. Backend and Database Integration

To use Python Flask for processing assessment requests, validating input data, calculating results, and communicating with the SQLite database.

8. Local Artificial Intelligence Integration

To provide AI-generated recommendations using a locally running Ollama model without depending on a paid cloud AI API.

### 4.3 Expected Outcomes

The project aims to achieve the following outcomes:

A functional web-based student placement readiness assessment application.

Accurate calculation of scores from student-provided skill ratings.

Personalized AI-generated placement preparation recommendations.

Secure input validation for student assessment data.

Persistent storage of assessment records.

A simple interface for reviewing previous assessments.

Improved awareness of students' self-reported preparation strengths and weaknesses.

### 4.4 Project Significance

The AI Placement Readiness Tracker demonstrates how web development, backend programming, database management, and Artificial Intelligence can be combined to create a practical educational application.

The project encourages students to evaluate their preparation regularly and focus on improving the skills relevant to placement interviews.

## 5. TECHNOLOGIES USED

### 5.1 Frontend Technologies

**HTML5 (HyperText Markup Language)**

HTML5 is used to create the structure of the AI Placement Readiness Tracker website.

It provides the student assessment form, skill input fields, buttons, results section, AI feedback display, and assessment history section.

**CSS3 (Cascading Style Sheets)**

CSS3 is used to design and style the web application.

It controls the layout, colors, fonts, buttons, input fields, and visual presentation of the assessment results.

**JavaScript**

JavaScript is used to make the website interactive.

Its main responsibilities include:

- Validating student input.
- Handling the Analyze and Reset buttons.
- Sending requests to the Flask backend.
- Displaying readiness scores and AI feedback.
- Retrieving and displaying assessment history.
- Updating the website dynamically without requiring a manual page reload.

### 5.2 Backend Technologies

**Python**

Python is the primary programming language used for backend development.

It handles student assessment data, score calculations, database operations, and AI integration.

**Flask**

Flask is a lightweight Python web framework used to develop the backend application.

The project uses Flask to provide API endpoints:

- `/analyze` — Validates student information, calculates readiness scores, and saves assessment records.
- `/ai-feedback` — Generates personalized recommendations using the local AI model.
- `/history` — Retrieves previously saved student assessments.

**Flask-CORS**

Flask-CORS enables communication between the frontend and Flask backend when they run on different local ports.

### 5.3 Database Technology

**SQLite**

SQLite is a lightweight relational database used to store student assessment records.

The database stores information such as:

- Student name.
- Programming score.
- Communication score.
- Problem-solving score.
- Technical knowledge score.
- Total points.
- Overall readiness score.
- Readiness level.

The database file used in the project is `students.db`.

### 5.4 Artificial Intelligence Technologies

**Ollama**

Ollama is a platform for running language models locally.

In this project, Ollama is used to generate personalized placement preparation feedback without requiring a cloud-based AI API.

**Llama 3.2 (3B)**

Llama 3.2 (3B) is the language model used by the application.

The model analyzes the four student-provided skill ratings and generates:

1. An assessment of the student's strengths.
2. Areas requiring improvement.
3. Practical placement preparation recommendations.
4. A motivational message.

The smaller 3B model was selected to improve feedback response time on the development computer.

### 5.5 Development Tools

**Visual Studio Code**

Visual Studio Code is used to write, edit, organize, and test the project files.

**Live Server**

Live Server is used to run the frontend website locally during development.

**Windows PowerShell**

PowerShell is used to execute Python commands, install dependencies, start the Flask backend, and manage Ollama models.

**Python Virtual Environment**

A Python virtual environment (`.venv`) is used to manage the project's Python dependencies separately from other Python projects.

### 5.6 Technology Summary

| Component | Technology |
|---|---|
| Frontend Structure | HTML5 |
| Frontend Styling | CSS3 |
| Frontend Logic | JavaScript |
| Backend Language | Python |
| Backend Framework | Flask |
| Cross-Origin Requests | Flask-CORS |
| Database | SQLite |
| AI Runtime | Ollama |
| AI Model | Llama 3.2 (3B) |
| Code Editor | Visual Studio Code |
| Local Frontend Server | Live Server |
| Development Platform | Windows |

### 5.7 Reasons for Selecting These Technologies

The selected technologies are suitable for developing a lightweight educational web application.

HTML, CSS, and JavaScript provide an accessible frontend. Python and Flask simplify backend development and API integration.

SQLite provides persistent storage without requiring a separate database server.

Ollama allows the application to generate AI feedback locally, while Llama 3.2 (3B) offers a practical balance between response speed and feedback quality for this project.

6. SYSTEM ARCHITECTURE

6.1 Overview

The AI Placement Readiness Tracker follows a client-server architecture consisting of four main components:

Frontend User Interface

Flask Backend Server

SQLite Database

Ollama AI Model

The frontend collects student information and displays results. The Flask backend processes assessment requests, calculates scores, communicates with the database, and requests AI-generated feedback.

6.2 System Architecture Diagram

          +--------------------------+
          |       STUDENT            |
          |  Enters Name and Scores  |
          +------------+-------------+
                       |
                       v
          +--------------------------+
          |    FRONTEND WEBSITE      |
          |  HTML, CSS, JavaScript   |
          +------------+-------------+
                       |
                       | HTTP Requests
                       v
          +--------------------------+
          |      FLASK BACKEND       |
          |        Python            |
          +------------+-------------+
                       |
             +---------+---------+
             |                   |
             v                   v
    +----------------+  +------------------+
    | SQLite Database|  |    Ollama AI     |
    |   students.db  |  |  Llama 3.2 (3B)  |
    +----------------+  +------------------+
             |                   |
             +---------+---------+
                       |
                       v
          +--------------------------+
          |      RESULTS             |
          | Score, Readiness Level,  |
          | AI Feedback and History  |
          +--------------------------+

6.3 Frontend Architecture

The frontend is developed using HTML5, CSS3, and JavaScript.

It provides an interface where students enter their names and rate four skills:

Programming

Communication

Problem Solving

Technical Knowledge

JavaScript validates the inputs and sends HTTP requests to the Flask backend.

The frontend displays the calculated readiness score, readiness level, personalized AI feedback, and previous assessment records.

6.4 Backend Architecture

The backend is developed using Python and Flask.

It exposes three main API endpoints:

POST /analyze

This endpoint receives the student's name and skill scores, validates the input, calculates the overall readiness score, determines the readiness level, and saves the assessment to the database.

POST /ai-feedback

This endpoint receives the student's skill scores and requests personalized feedback from the locally running Ollama model.

GET /history

This endpoint retrieves saved assessment records from the SQLite database and returns them to the frontend.

6.5 Database Architecture

SQLite is used for persistent data storage.

The database file is named students.db.

The application stores assessment records in the assessments table.

Each record contains the student's name, four skill ratings, total points, overall readiness score, and readiness level.

The assessment history feature retrieves saved records and displays them on the website.

6.6 Artificial Intelligence Architecture

The application uses Ollama to run the Llama 3.2 (3B) language model locally.

When a student submits an assessment, the frontend requests AI feedback separately from the score calculation.

The Flask backend prepares a prompt containing the student's four skill scores and sends it to Ollama.

The AI model generates personalized feedback that includes:

Student strengths.

Skills requiring improvement.

Three practical recommendations.

A motivational message.

The generated response is returned to the frontend and displayed in the AI feedback section.

6.7 Data Flow

The application follows these steps:

The student opens the website.

The student enters their name and four skill ratings.

JavaScript validates the submitted information.

The frontend sends the assessment to the Flask /analyze endpoint.

Flask calculates the overall readiness score and readiness level.

The assessment is saved in the SQLite database.

The frontend displays the calculated results.

The frontend requests personalized feedback through /ai-feedback.

Ollama generates feedback using Llama 3.2 (3B).

The frontend displays the AI recommendations.

The student can view previous assessments through the /history endpoint.

6.8 Score Calculation

Each skill is rated from 1 to 10.

The maximum total score is 40.

Total Points = Programming + Communication + Problem Solving + Technical Knowledge

Overall Readiness Score = (Total Points / 40) × 100

For example, if a student enters:

Skill

Score

Programming

8

Communication

7

Problem Solving

9

Technical Knowledge

8

Total

32/40

The overall readiness score is:

(32 / 40) × 100 = 80%

This percentage is used by the application to determine the student's readiness level.

7. IMPLEMENTATION

7.1 Introduction

The AI Placement Readiness Tracker was implemented using frontend development, Python backend programming, SQLite database integration, and local Artificial Intelligence.

The development process was divided into several stages to ensure that each component worked correctly.

7.2 Frontend Implementation

The frontend was developed using HTML5, CSS3, and JavaScript.

The main frontend files are:

index.html — Defines the structure of the website.

static/css/style.css — Controls the website's visual appearance.

static/js/main.js — Handles user interaction, validation, and API communication.

The frontend includes a student assessment form, an Analyze button, a Reset button, a results section, an AI feedback section, and an assessment history feature.

JavaScript sends assessment data to the Flask backend and displays the returned results dynamically.

7.3 Backend Implementation

The backend was implemented using Python and the Flask framework.

The main backend file is app.py.

Flask handles three important API endpoints:

1. POST /analyze

This endpoint:

Receives student information.

Validates the student's name and skill ratings.

Calculates the total points and readiness percentage.

Determines the placement readiness level.

Saves the assessment to SQLite.

Returns the calculated results.

2. POST /ai-feedback

This endpoint:

Receives the student's skill scores.

Prepares an AI prompt.

Sends the prompt to Ollama.

Receives personalized AI feedback.

Returns the generated recommendations to the frontend.

3. GET /history

This endpoint:

Connects to the SQLite database.

Retrieves previous student assessments.

Returns the records in JSON format.

Allows the frontend to display assessment history.

7.4 Database Implementation

The application uses SQLite for storing student assessment records.

The database file is named students.db.

The database.py file is used to initialize the database structure.

The database contains an assessments table for storing student assessment information.

The stored information includes student names, individual skill scores, total points, overall scores, and readiness levels.

The database provides persistent storage, meaning assessment records remain available after the application is restarted.

7.5 AI Model Integration

The project integrates Ollama with the Llama 3.2 (3B) language model.

Initially, the application used the larger Llama 3.1 (8B) model. During testing, AI feedback generation took more than one minute.

To improve response time, the model was changed to Llama 3.2 (3B).

In the local development tests, the smaller model generated feedback in less than 10 seconds.

The AI feedback includes:

An evaluation of the student's strengths.

Identification of weaker skills.

Three practical improvement recommendations.

A motivational message.

7.6 Input Validation

Input validation was implemented to prevent invalid assessment submissions.

The system checks that:

The student name is not empty.

All four skill scores are provided.

Each skill score is a whole number.

Each skill score is between 1 and 10.

If an input is invalid, the application displays an error message instead of processing the assessment.

7.7 Score Calculation

The readiness score is calculated using the following formula:

Total Points = Sum of Four Skill Scores

Overall Score = (Total Points / 40) × 100

For example:

Programming = 8

Communication = 7

Problem Solving = 9

Technical Knowledge = 8

Total Points = 32

Overall Score = (32 / 40) × 100 = 80%

The application uses the calculated percentage to determine the student's readiness level.

7.8 Testing and Validation

The application was tested using several scenarios.

Test Case

Expected Result

Observed Result

Enter valid student details

Assessment calculated

Passed

Enter skill score greater than 10

Validation error displayed

Passed

Leave student name empty

Validation error displayed

Passed

Click Reset

Form and results cleared

Passed

Submit a valid assessment

Record saved in SQLite

Passed

View Assessment History

Saved records displayed

Passed

Request AI feedback

Personalized feedback generated

Passed

Test Llama 3.2 (3B)

Faster AI response

Passed

7.9 Challenges Faced

During development, several technical challenges were encountered.

AI Response Delay

The initial AI model required more than one minute to generate feedback.

This was improved by switching to the smaller Llama 3.2 (3B) model.

Automatic Website Refresh

The frontend sometimes refreshed automatically after saving assessment records, causing the results to disappear.

Live Server settings were adjusted to delay automatic refreshing during development.

Database Integration

SQLite was integrated with the Flask backend to save and retrieve student assessments.

Frontend and Backend Communication

JavaScript Fetch API requests were used to communicate with the Flask backend.

Flask-CORS was configured to support communication between the frontend and backend running on different local ports.

7.10 Implementation Summary

The completed implementation demonstrates integration between frontend development, backend APIs, database storage, and local AI inference.

The application successfully calculates readiness scores, generates personalized AI recommendations, and stores assessment history.

The system provides a functional prototype for AI-assisted student placement preparation.

## 8. RESULTS AND SCREENSHOTS

### 8.1 Introduction

The AI Placement Readiness Tracker was developed and tested successfully in the local development environment.

The application allows students to enter skill ratings, calculate placement readiness scores, receive AI-generated feedback, and view previous assessment records.

The following screenshots demonstrate the main features of the application.

### 8.2 Application Homepage

The homepage provides a user-friendly interface where students can enter their names and evaluate four important placement-related skills.

The assessment form includes Programming, Communication, Problem Solving, and Technical Knowledge.

**Figure 8.1: Application Homepage**

![AI Placement Readiness Tracker Homepage](../screenshots/homepage.png)

### 8.3 Placement Readiness Analysis Results

After entering valid student details and clicking the Analyze button, the application calculates the overall readiness score.

For example, the following scores were used during testing:

| Skill | Score |
|---|---:|
| Programming | 8 |
| Communication | 7 |
| Problem Solving | 9 |
| Technical Knowledge | 8 |
| **Total Points** | **32/40** |
| **Overall Score** | **80%** |

The application also generates personalized AI feedback using the Ollama Llama 3.2 (3B) model.

**Figure 8.2: Placement Readiness Results and AI Feedback**

![Placement Readiness Analysis Results](../screenshots/analysis-result.png)

### 8.4 Student Assessment History

The application stores student assessment records in an SQLite database.

Users can click the View History button to retrieve and display previous assessment records.

This feature allows students to review their earlier self-assessments.

**Figure 8.3: Student Assessment History**

![Student Assessment History](../screenshots/assessment-history.png)

### 8.5 AI Performance Results

During initial testing, the application used the Llama 3.1 (8B) model, which required more than one minute to generate feedback.

The AI model was later changed to Llama 3.2 (3B) to improve response speed.

| AI Model | Observed Response Time |
|---|---|
| Llama 3.1 (8B) | More than 60 seconds |
| Llama 3.2 (3B) | Less than 10 seconds |

These observations were recorded during local development testing. Actual response times may vary depending on computer hardware and system workload.

### 8.6 Testing Results

The following features were verified during development:

- Student name and skill score validation.
- Automatic readiness score calculation.
- Readiness level display.
- Personalized AI feedback generation.
- SQLite assessment storage.
- Assessment history retrieval.
- Reset functionality.
- Frontend and backend communication.

### 8.7 Result Summary

The testing demonstrated that the application can successfully process student self-assessments, calculate readiness scores, generate personalized AI recommendations, and retrieve saved assessment records.

The results indicate that the developed prototype meets its primary functional objectives.

## 9. CONCLUSION AND FUTURE SCOPE

### 9.1 Conclusion

The AI Placement Readiness Tracker was successfully developed as a web-based application to help students evaluate their preparation for campus placement opportunities.

The project integrates HTML, CSS, JavaScript, Python, Flask, SQLite, and Ollama to provide an AI-assisted student assessment platform.

The application evaluates four important placement-related skills:

1. Programming
2. Communication
3. Problem Solving
4. Technical Knowledge

Based on the student-provided ratings, the system calculates an overall placement readiness score and determines a readiness level.

The integration of Ollama with the Llama 3.2 (3B) model enables the application to generate personalized feedback, identify weaker skills, and recommend practical improvement activities.

The SQLite database stores student assessment records, allowing users to view previous evaluations.

Testing confirmed that the application's main features, including input validation, score calculation, AI feedback generation, and assessment history, function correctly in the local development environment.

The project demonstrates how web development, database management, and Artificial Intelligence can be combined to create a useful educational application.

Although the system does not guarantee placement success, it provides students with a structured way to reflect on their current preparation and identify areas for improvement.

### 9.2 Future Scope

The AI Placement Readiness Tracker can be enhanced with additional features to improve its functionality and usefulness.

**1. Student Login and Registration**

A secure authentication system can be introduced to allow students to create personal accounts and access their individual assessment histories.

**2. Resume Analysis**

AI-powered resume analysis can be integrated to evaluate resume content and provide suggestions for improving presentation and relevance.

**3. Mock Interview System**

An AI-assisted mock interview feature can help students practice technical and HR interview questions.

**4. Coding Skill Assessment**

Programming quizzes and coding challenges can be introduced to evaluate practical programming skills instead of relying only on self-reported ratings.

**5. Performance Analytics**

Interactive charts and progress reports can be developed to help students compare assessments over time.

**6. Personalized Learning Roadmaps**

The AI system can recommend structured learning plans based on each student's weaker skills.

**7. Cloud Deployment**

The application can be deployed to an online hosting environment with a suitable backend and AI inference infrastructure, allowing students to access it remotely.

**8. Mobile-Friendly Application**

The user interface can be further optimized for mobile devices, or a dedicated mobile application can be developed.

### 9.3 Final Summary

The AI Placement Readiness Tracker achieves its primary goal of providing a functional student self-assessment system with AI-generated placement preparation recommendations.

The project serves as a foundation for future development of a more comprehensive AI-powered placement preparation platform.

## 10. REFERENCES

The following official documentation and learning resources are relevant to the technologies used in developing the AI Placement Readiness Tracker.

### 10.1 Programming and Web Development

**1. Python Documentation**

Python Software Foundation.

https://docs.python.org/3/

**2. HTML, CSS, and JavaScript Documentation**

Mozilla Developer Network (MDN Web Docs).

https://developer.mozilla.org/

**3. Flask Documentation**

Pallets Projects.

https://flask.palletsprojects.com/

**4. Flask-CORS Documentation**

https://flask-cors.readthedocs.io/

### 10.2 Database Technology

**5. SQLite Documentation**

SQLite Development Team.

https://www.sqlite.org/docs.html

### 10.3 Artificial Intelligence

**6. Ollama Documentation**

Ollama.

https://docs.ollama.com/

**7. Llama Model Documentation**

Meta AI.

https://www.llama.com/

### 10.4 Development Tools

**8. Visual Studio Code Documentation**

Microsoft.

https://code.visualstudio.com/docs

**9. Git Documentation**

Git Project.

https://git-scm.com/doc

### 10.5 Project Source Code

**10. AI Placement Readiness Tracker**

Locally developed college project using HTML, CSS, JavaScript, Python, Flask, SQLite, Ollama, and Llama 3.2 (3B).

The project includes frontend source files, backend API implementation, database integration, assessment history, and AI-generated feedback.