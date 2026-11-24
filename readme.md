# AI Placement Readiness Tracker

## Project Overview

AI Placement Readiness Tracker is a web-based application designed to help students evaluate their preparation for campus placements.

The application analyzes students' skills, calculates their placement readiness scores, and provides personalized recommendations using Artificial Intelligence.

## Features

- Student placement readiness assessment
- Programming skill evaluation
- Communication skill evaluation
- Problem-solving skill evaluation
- Technical knowledge evaluation
- Automatic overall score calculation
- Placement readiness level prediction
- Personalized AI-generated feedback
- Student assessment history
- SQLite database integration
- Input validation and reset functionality

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Python
- Flask
- Flask-CORS

**Database**
- SQLite

**Artificial Intelligence**
- Ollama
- Llama 3.2 (3B)

## How the Application Works

1. The student enters their name.
2. The student rates four skills on a scale of 1 to 10.
3. The Flask backend validates the submitted scores.
4. The application calculates an overall readiness score out of 100.
5. The assessment is saved in the SQLite database.
6. Ollama generates personalized feedback based on the student's skills.
7. The student can view previous assessment records.

## Project Structure

placement-readiness-analyzer/
│
├── app.py
├── database.py
├── students.db
├── index.html
├── README.md
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── main.js

## Future Enhancements

Student login and registration
Interactive performance charts
Resume analysis
Mock interview preparation
Personalized learning roadmaps
Cloud deployment
Conclusion

The AI Placement Readiness Tracker helps students identify their strengths and weaknesses and receive practical recommendations for improving their placement preparation.

The project demonstrates frontend development, Python backend development, database management, REST API integration, and local AI integration.