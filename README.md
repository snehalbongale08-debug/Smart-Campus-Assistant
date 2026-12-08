# Smart Campus Assistant

**Your Smart Companion for College Life**

## About the Project

Smart Campus Assistant is a web-based application designed to help students manage their daily college activities in one place.

It provides tools to organize lectures, track assignments, manage reminders, view college notices, create study plans, and get AI-powered study assistance.

## Key Features

1. **Smart Timetable** – Manage daily lectures and schedules.
2. **Assignment Tracker** – Add, update, delete, and track assignments.
3. **Smart Reminders** – Save and manage important reminders.
4. **Digital Notice Board** – Add, edit, delete, and view college notices.
5. **AI Study Planner** – Generate study plans based on subject, topic, and available study hours.
6. **AI Study Assistant** – Get answers to study-related questions with the help of a locally running AI model.

## Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask
- Flask-CORS
- SQLite
- Ollama
- Qwen 2.5 (1.5B)

## Project Structure

- `index.html` – Main dashboard
- `style.css` – Website styling
- `home.js` – Dashboard functionality
- `app.py` – Flask backend and API routes
- `database.py` – Database setup
- `campus.db` – SQLite database
- `timetable.html` – Timetable page
- `assignment.html` – Assignment page
- `reminder.html` – Reminder page
- `study-planner.html` – Study Planner page
- `notice-board.html` – Notice Board page
- `ai-assistant.html` – AI Study Assistant page
- `ai-assistant.js` – AI Assistant frontend functionality

## How to Run the Project

### 1. Install Python

Install Python on your computer.

### 2. Install Required Packages

Open the project folder in VS Code terminal and run:

```bash
pip install flask flask-cors
```

### 3. Initialize the Database

```bash
python database.py
```

### 4. Install and Set Up Ollama

Install Ollama from:

https://ollama.com/

Download the Qwen model:

```bash
ollama pull qwen2.5:1.5b
```

Make sure Ollama is running before using the AI Study Assistant.

### 5. Start the Backend

```bash
python app.py
```

### 6. Open the Application

Open the application in your browser:

http://127.0.0.1:5000

## Project Goal

Our goal is to make college life more organized, productive, and easier for students through a single digital platform with smart features and AI assistance.

**Project Name:** Smart Campus Assistant