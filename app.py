
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import ollama
import sqlite3
import os
from database import create_database 

# Load API key from .env file
load_dotenv()

create_database()  # Initialize the database

app = Flask(__name__)
CORS(app)

# Configure local Ollama model
model = "llama3.2:3b"

# Connect to Ollama running on this laptop
ollama_client = ollama.Client(host="http://127.0.0.1:11434")

print("Ollama local model configured:", model)



# Built-in personalized recommendation engine
def generate_fallback_feedback(scores):

    skills = [
        "Programming",
        "Communication",
        "Problem Solving",
        "Technical Knowledge"
    ]

    recommendations = [
        "Practice Python and coding exercises for 45 minutes daily.",
        "Practice spoken English and mock interviews daily.",
        "Solve at least three logical and problem-solving questions daily.",
        "Revise core technical subjects and build practical projects."
    ]

    percentage = (sum(scores) / 40) * 100

    feedback = [
        f"Overall Placement Readiness: {percentage:.1f}%",
        "",
        "Personalized Skill Assessment:"
    ]

    for i in range(4):

        if scores[i] >= 8:
            feedback.append(
                f"{skills[i]}: Strong. Maintain your performance."
            )

        elif scores[i] >= 6:
            feedback.append(
                f"{skills[i]}: Good, but needs more practice."
            )

        else:
            feedback.append(
                f"{skills[i]}: Needs significant improvement."
            )

    feedback.append("")
    feedback.append("Top Recommendations:")

    priority = sorted(range(4), key=lambda i: scores[i])

    for number, i in enumerate(priority[:3], start=1):
        feedback.append(
            f"{number}. {recommendations[i]}"
        )

    feedback.append("")
    feedback.append(
        "Stay consistent, practice regularly, and believe in your progress!"
    )

    feedback.append("")
    feedback.append("Source: Built-in recommendation engine")

    return "\n".join(feedback)


# Hybrid AI feedback system
def generate_ai_feedback(scores):

    # Use built-in recommendations on Render
    if os.getenv("RENDER") == "true":
        return generate_fallback_feedback(scores)

    prompt = f"""
    You are an expert student placement advisor.

    Analyze these skill scores out of 10:

    Programming: {scores[0]}
    Communication: {scores[1]}
    Problem Solving: {scores[2]}
    Technical Knowledge: {scores[3]}

    Provide strengths, areas for improvement,
    three practical recommendations,
    and a motivating final message.

    Keep the feedback personalized and clear.
    """

    try:
        response = ollama_client.generate(
            model=model,
            prompt=prompt
        )

        return response["response"].strip()

    except Exception as error:
        print("OLLAMA ERROR:", repr(error))

        return generate_fallback_feedback(scores)



# Save student assessment to SQLite database
def save_assessment(student_name, scores, total, percentage, readiness_level):

    connection = sqlite3.connect(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "students.db"),
    timeout=30
    )
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO assessments (
            student_name,
            programming,
            communication,
            problem_solving,
            technical_knowledge,
            total_points,
            overall_score,
            readiness_level
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        student_name,
        scores[0],
        scores[1],
        scores[2],
        scores[3],
        total,
        percentage,
        readiness_level
    ))

    connection.commit()
    connection.close()


@app.route("/")
def home():
    return jsonify({
        "message": "AI Readiness Tracker Backend is running!",
        "status": "success"
    })


@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.get_json(silent=True)

    if not isinstance(data, dict) or not data:
        return jsonify({
            "error": "No assessment data received"
        }), 400

    skills = [
        "programming",
        "communication",
        "problemSolving",
        "technicalKnowledge"
    ]

    scores = []

    for skill in skills:
        score = data.get(skill)

        if (
            not isinstance(score, int)
            or isinstance(score, bool)
            or score < 1
            or score > 10
        ):
            return jsonify({
                "error": f"Invalid score for {skill}. Enter a whole number from 1 to 10."
            }), 400

        scores.append(score)

    # Calculate scores
    total = sum(scores)
    percentage = (total / 40) * 100

    # Get student name
    student_name = str(data.get("studentName", "")).strip()

    if not student_name:
        return jsonify({
            "error": "Student name is required"
        }), 400

    # Calculate readiness level
    readiness_level = (
        "Excellent" if percentage >= 85
        else "Good" if percentage >= 65
        else "Needs Improvement"
    )

    # Save assessment to SQLite database
    
    
    try:
        save_assessment(
            student_name,
            scores,
            total,
            percentage,
            readiness_level
        )
        print("DATABASE SAVE SUCCESSFUL")

    except Exception as error:
        print("DATABASE ERROR:", repr(error))


    # Generate AI feedback
    ai_feedback = "AI feedback is loading..."

    return jsonify({
        "totalPoints": total,
        "overallScore": percentage,
        "aiFeedback": ai_feedback,
        "readinessLevel": (
            "Excellent" if percentage >= 85
            else "Good" if percentage >= 65
            else "Needs Improvement"
        )
    })

@app.route("/ai-feedback", methods=["POST"])
def ai_feedback_route():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid data"}), 400

    skill_names = [
        "programming",
        "communication",
        "problemSolving",
        "technicalKnowledge"
    ]

    scores = []

    for skill in skill_names:
        score = data.get(skill)

        if (
            not isinstance(score, int)
            or isinstance(score, bool)
            or score < 1
            or score > 10
        ):
            return jsonify({
                "error": f"Invalid score for {skill}"
            }), 400

        scores.append(score)

    feedback = generate_ai_feedback(scores)

    return jsonify({
        "aiFeedback": feedback
    })

# Get saved student assessment history
@app.route("/history", methods=["GET"])
def get_history():

    connection = sqlite3.connect(
        os.path.join(
            os.path.dirname(os.path.abspath(__file__)),
            "students.db"
        )
    )

    connection.row_factory = sqlite3.Row
    cursor = connection.cursor()

    cursor.execute("""
        SELECT *
        FROM assessments
        ORDER BY id DESC
    """)

    records = cursor.fetchall()
    connection.close()

    history = [dict(record) for record in records]

    return jsonify({
        "history": history
    })

if __name__ == "__main__":
    app.run(debug=True)