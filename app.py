
from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import urllib.request
import json

app = Flask(__name__)
CORS(app)

def get_database():
    connection = sqlite3.connect("campus.db")
    connection.row_factory = sqlite3.Row
    return connection

@app.route("/")
def home():
    return jsonify({
        "message": "Smart Campus Assistant Backend is Running!",
        "status": "Success"
    })

@app.route("/api/status")
def status():
    return jsonify({
        "backend": "Connected",
        "database": "SQLite",
        "project": "Smart Campus Assistant"
    })

@app.route("/api/students", methods=["POST"])
def add_student():
    data = request.get_json()

    if not data or not data.get("name"):
        return jsonify({"error": "Student name is required"}), 400

    connection = get_database()
    try:
        cursor = connection.cursor()
        cursor.execute(
            "INSERT INTO students (name, email) VALUES (?, ?)",
            (data["name"], data.get("email"))
        )
        connection.commit()
        return jsonify({
            "message": "Student added successfully",
            "id": cursor.lastrowid
        }), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Email already exists"}), 409
    finally:
        connection.close()

@app.route("/api/students", methods=["GET"])
def get_students():
    connection = get_database()
    students = connection.execute(
        "SELECT * FROM students"
    ).fetchall()
    connection.close()
    return jsonify([dict(student) for student in students])

def get_assignment_context():
    connection = get_database()

    rows = connection.execute(
        "SELECT title, subject, deadline, status FROM assignments ORDER BY id DESC"
    ).fetchall()

    connection.close()

    if not rows:
        return "The student has no assignments currently."

    assignment_info = []

    for row in rows:
        assignment_info.append(
            f"Assignment: {row['title']}, "
            f"Subject: {row['subject']}, "
            f"Deadline: {row['deadline']}, "
            f"Status: {row['status']}"
        )

    return "\n".join(assignment_info)

def get_timetable_context():
    connection=get_database()
    
    rows=connection.execute(
        "SELECT day, subject, time FROM lectures ORDER BY id"
    ).fetchall()
    connection.close()
    if not rows:
        return "The student has no lectures scheduled."
    
    lecture_info=[]
    for row in rows:
        lecture_info.append(
            f"Day:{row['day']},"
            f"Subject:{row['subject']},"
            f"Time:{row['time']}"
    )
        return "\n".join(lecture_info)
    
def get_reminder_context():
    connection=get_database()
        
    rows=connection.execute(
    "SELECT title, date, time FROM reminders ORDER BY id"
    ).fetchall()
    connection.close()
    if not rows:
        return "The student has no reminders currently."
    reminder_info=[]
    
    for row in rows:
        reminder_info.append(
            f"Reminder: {row['title']}, "
            f"Date: {row['date']}, "
            f"Time: {row['time']}"
        )
        return "\n".join(reminder_info)

# Add Assignment
@app.route("/api/assignments", methods=["POST"])
def add_assignment():
    data = request.get_json()

    if not data or not data.get("name") or not data.get("subject"):
        return jsonify({"error": "Name and subject are required"}), 400

    connection = get_database()
    cursor = connection.cursor()
    cursor.execute(
        """INSERT INTO assignments (title, subject, deadline)
           VALUES (?, ?, ?)""",
        (data["name"], data["subject"], data.get("date", ""))
    )
    connection.commit()
    new_id = cursor.lastrowid
    connection.close()

    return jsonify({"message": "Assignment added", "id": new_id}), 201

# Get Assignments
@app.route("/api/assignments", methods=["GET"])
def get_assignments():
    connection = get_database()
    rows = connection.execute(
        "SELECT * FROM assignments ORDER BY id DESC"
    ).fetchall()
    connection.close()

    return jsonify([
        {
            "id": row["id"],
            "name": row["title"],
            "subject": row["subject"],
            "date": row["deadline"],
            "completed": row["status"] == "Completed"
        }
        for row in rows
    ])

# Edit Assignment
@app.route("/api/assignments/<int:assignment_id>", methods=["PUT"])
def edit_assignment(assignment_id):
    data = request.get_json()

    connection = get_database()
    cursor = connection.cursor()
    cursor.execute(
        """UPDATE assignments SET title=?, subject=?
           WHERE id=?""",
        (data["name"], data["subject"], assignment_id)
    )
    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Assignment not found"}), 404

    return jsonify({"message": "Assignment updated"})

# Update Assignment Status
@app.route("/api/assignments/<int:assignment_id>/status", methods=["PATCH"])
def update_assignment_status(assignment_id):
    data = request.get_json()
    status_value = "Completed" if data.get("completed") else "Pending"

    connection = get_database()
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE assignments SET status=? WHERE id=?",
        (status_value, assignment_id)
    )
    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Assignment not found"}), 404

    return jsonify({"message": "Status updated"})

# Delete Assignment
@app.route("/api/assignments/<int:assignment_id>", methods=["DELETE"])
def delete_assignment(assignment_id):
    connection = get_database()
    cursor = connection.cursor()
    cursor.execute(
        "DELETE FROM assignments WHERE id=?",
        (assignment_id,)
    )
    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Assignment not found"}), 404

    return jsonify({"message": "Assignment deleted"})


# Add Lecture
@app.route("/api/lectures", methods=["POST"])
def add_lecture():
    data = request.get_json()

    if not data or not data.get("day") or not data.get("subject") or not data.get("time"):
        return jsonify({"error": "All lecture details are required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO lectures (day, subject, time) VALUES (?, ?, ?)",
        (data["day"], data["subject"], data["time"])
    )

    connection.commit()
    new_id = cursor.lastrowid
    connection.close()

    return jsonify({"message": "Lecture added", "id": new_id}), 201


# Get Lectures
@app.route("/api/lectures", methods=["GET"])
def get_lectures():
    connection = get_database()

    rows = connection.execute(
        "SELECT * FROM lectures ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(row) for row in rows])


# Edit Lecture
@app.route("/api/lectures/<int:lecture_id>", methods=["PUT"])
def edit_lecture(lecture_id):
    data = request.get_json()

    if not data or not data.get("day") or not data.get("subject") or not data.get("time"):
        return jsonify({"error": "All lecture details are required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE lectures SET day=?, subject=?, time=? WHERE id=?",
        (data["day"], data["subject"], data["time"], lecture_id)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Lecture not found"}), 404

    return jsonify({"message": "Lecture updated"})


# Delete Lecture
@app.route("/api/lectures/<int:lecture_id>", methods=["DELETE"])
def delete_lecture(lecture_id):
    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM lectures WHERE id=?",
        (lecture_id,)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Lecture not found"}), 404

    return jsonify({"message": "Lecture deleted"})

# Add Reminder
@app.route("/api/reminders", methods=["POST"])
def add_reminder():
    data = request.get_json()

    if not data or not data.get("title"):
        return jsonify({"error": "Reminder title is required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO reminders (title, date, time) VALUES (?, ?, ?)",
        (data["title"], data.get("date", ""), data.get("time", ""))
    )

    connection.commit()
    new_id = cursor.lastrowid
    connection.close()

    return jsonify({"message": "Reminder added", "id": new_id}), 201


# Get Reminders
@app.route("/api/reminders", methods=["GET"])
def get_reminders():
    connection = get_database()

    rows = connection.execute(
        "SELECT * FROM reminders ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(row) for row in rows])


# Edit Reminder
@app.route("/api/reminders/<int:reminder_id>", methods=["PUT"])
def edit_reminder(reminder_id):
    data = request.get_json()

    if not data or not data.get("title"):
        return jsonify({"error": "Reminder title is required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE reminders SET title=?, date=?, time=? WHERE id=?",
        (data["title"], data.get("date", ""), data.get("time", ""), reminder_id)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Reminder not found"}), 404

    return jsonify({"message": "Reminder updated"})


# Delete Reminder
@app.route("/api/reminders/<int:reminder_id>", methods=["DELETE"])
def delete_reminder(reminder_id):
    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM reminders WHERE id=?",
        (reminder_id,)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Reminder not found"}), 404

    return jsonify({"message": "Reminder deleted"})

# Add Notice
@app.route("/api/notices", methods=["POST"])
def add_notice():
    data = request.get_json()

    if not data or not data.get("title") or not data.get("details"):
        return jsonify({"error": "Title and details are required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        """INSERT INTO notices (title, category, details, date)
           VALUES (?, ?, ?, ?)""",
        (
            data["title"],
            data.get("category", ""),
            data["details"],
            data.get("date", "")
        )
    )

    connection.commit()
    new_id = cursor.lastrowid
    connection.close()

    return jsonify({"message": "Notice published", "id": new_id}), 201


# Get Notices
@app.route("/api/notices", methods=["GET"])
def get_notices():
    connection = get_database()

    rows = connection.execute(
        "SELECT * FROM notices ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(row) for row in rows])


# Edit Notice
@app.route("/api/notices/<int:notice_id>", methods=["PUT"])
def edit_notice(notice_id):
    data = request.get_json()

    if not data or not data.get("title") or not data.get("details"):
        return jsonify({"error": "Title and details are required"}), 400

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        """UPDATE notices SET title=?, category=?, details=?, date=?
           WHERE id=?""",
        (
            data["title"],
            data.get("category", ""),
            data["details"],
            data.get("date", ""),
            notice_id
        )
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Notice not found"}), 404

    return jsonify({"message": "Notice updated"})


# Delete Notice
@app.route("/api/notices/<int:notice_id>", methods=["DELETE"])
def delete_notice(notice_id):
    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM notices WHERE id=?",
        (notice_id,)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Notice not found"}), 404

    return jsonify({"message": "Notice deleted"})

# Add Study Plan
@app.route("/api/study-plans", methods=["POST"])
def add_study_plan():
    data = request.get_json()

    if not data or not data.get("subject") or not data.get("topic"):
        return jsonify({"error": "Subject and topic are required"}), 400

    try:
        hours = float(data.get("hours", 0))

        if hours <= 0 or hours > 24:
            return jsonify({"error": "Hours must be between 0 and 24"}), 400

    except (TypeError, ValueError):
        return jsonify({"error": "Invalid study hours"}), 400

    study_time = round(hours * 0.7 * 60)
    revision_time = round(hours * 0.2 * 60)
    break_time = round(hours * 60) - study_time - revision_time

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        """INSERT INTO study_plans
        (subject, topic, hours, study_time, revision_time, break_time)
        VALUES (?, ?, ?, ?, ?, ?)""",
        (
            data["subject"],
            data["topic"],
            hours,
            study_time,
            revision_time,
            break_time
        )
    )

    connection.commit()
    new_id = cursor.lastrowid
    connection.close()

    return jsonify({
        "message": "Study plan saved",
        "id": new_id
    }), 201


# Get All Study Plans
@app.route("/api/study-plans", methods=["GET"])
def get_study_plans():
    connection = get_database()

    rows = connection.execute(
        "SELECT * FROM study_plans ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(row) for row in rows])


# Edit Study Plan
@app.route("/api/study-plans/<int:plan_id>", methods=["PUT"])
def edit_study_plan(plan_id):
    data = request.get_json()

    if not data or not data.get("subject") or not data.get("topic"):
        return jsonify({"error": "Subject and topic are required"}), 400

    try:
        hours = float(data.get("hours", 0))

        if hours <= 0 or hours > 24:
            return jsonify({"error": "Invalid study hours"}), 400

    except (TypeError, ValueError):
        return jsonify({"error": "Invalid study hours"}), 400

    study_time = round(hours * 0.7 * 60)
    revision_time = round(hours * 0.2 * 60)
    break_time = round(hours * 60) - study_time - revision_time

    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        """UPDATE study_plans
        SET subject=?, topic=?, hours=?, study_time=?,
        revision_time=?, break_time=?
        WHERE id=?""",
        (
            data["subject"],
            data["topic"],
            hours,
            study_time,
            revision_time,
            break_time,
            plan_id
        )
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Study plan not found"}), 404

    return jsonify({"message": "Study plan updated"})


# Delete Study Plan
@app.route("/api/study-plans/<int:plan_id>", methods=["DELETE"])
def delete_study_plan(plan_id):
    connection = get_database()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM study_plans WHERE id=?",
        (plan_id,)
    )

    connection.commit()
    changed = cursor.rowcount
    connection.close()

    if changed == 0:
        return jsonify({"error": "Study plan not found"}), 404

    return jsonify({"message": "Study plan deleted"})

# AI Assistant using Ollama
@app.route("/api/ai-assistant", methods=["POST"])
def ai_assistant():
    data = request.get_json()

    if not data or not data.get("question"):
        return jsonify({"error": "Question is required"}), 400

    question = data["question"]
    assignment_context = get_assignment_context()
    timetable_context=get_timetable_context()
    reminder_context=get_reminder_context()

    prompt = f"""
    You are Smart Campus Assistant. 
    Student's actual assignments:
    {assignment_context}
    Student's timetable:
    {timetable_context}
    Student's reminders:
    {reminder_context}
    Student's question:
    {question}
    {reminder_context}
   Instructions:
    - Answer using the actual assignment, timetable and reminder information provided above.
    - Do not invent assignment, lecture or reminder details.
    - If no reminder data is available, say so clearly.
    - Give simple and clear answers.
    """
    

    payload = {
        "model": "qwen2.5:1.5b",
        "prompt": prompt,
        "stream": False
    }

    try:
        req = urllib.request.Request(
            "http://localhost:11434/api/generate",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"}
        )

        with urllib.request.urlopen(req, timeout=120) as response:
            result = json.loads(response.read().decode("utf-8"))

        return jsonify({
            "answer": result.get("response", "")
        })

    except Exception as error:
        return jsonify({
            "error": "AI service is not available. Please check Ollama."
        }), 503

if __name__ == "__main__":
    app.run(debug=True)