
import sqlite3
import os

DB_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "students.db"
)


def create_database():
    connection = sqlite3.connect(DB_PATH, timeout=30)
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS assessments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT NOT NULL,
            programming INTEGER NOT NULL,
            communication INTEGER NOT NULL,
            problem_solving INTEGER NOT NULL,
            technical_knowledge INTEGER NOT NULL,
            total_points INTEGER NOT NULL,
            overall_score REAL NOT NULL,
            readiness_level TEXT NOT NULL,
            assessment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    connection.close()

    print("Student database created successfully!")


if __name__ == "__main__":
    create_database()
