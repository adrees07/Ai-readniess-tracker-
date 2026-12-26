# AI Readiness Tracker

A placement preparation tool for students. Rate four skills, see which one needs work and turn the result into a practice plan.

![Python](https://img.shields.io/badge/Python-101F31?logo=python&logoColor=69e5cf) ![Flask](https://img.shields.io/badge/Flask-101F31?logo=flask) ![SQLite](https://img.shields.io/badge/SQLite-101F31?logo=sqlite) ![JavaScript](https://img.shields.io/badge/JavaScript-101F31?logo=javascript) ![Ollama](https://img.shields.io/badge/Ollama-101F31?logo=ollama)

**[Download the interactive demo](https://github.com/adrees07/Ai-readniess-tracker-/raw/refs/heads/main/docs/index.html)** · [Scoring code](app.py) · [Interface](static/js/main.js)

Open the downloaded HTML file in a browser. The demo has four sliders and instant practice suggestions. It works offline, without saving answers or calling a model.

## Try an assessment

| Enter your ratings | Review the full report |
| --- | --- |
| [![Assessment form with example scores](docs/assessment.jpg)](docs/assessment.jpg) | [![Readiness report showing 75 out of 100](docs/report.jpg)](docs/report.jpg) |

For example, **9** in programming, **6** in communication, **8** in problem solving and **7** in technical knowledge add up to **30/40**, or **75%**. Communication is the lowest rating. A useful next step is to record a one-minute project explanation and review it for clarity.

Each rating is a whole number from 1 to 10. The web interface rounds the percentage and shows *Placement Ready* at 80% and *Almost Ready* at 60%. The API stores a separate classification with thresholds of 85% and 65%. The score reflects self-ratings and does not predict hiring outcomes.

## Run the full app locally

Install Python 3.12 and Git. In PowerShell, run the following commands.

```powershell
git clone https://github.com/adrees07/Ai-readniess-tracker-.git tracker
cd tracker
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

The frontend uses the hosted API by default. For a fully local test, replace all three occurrences of `https://ai-readniess-tracker.onrender.com` in [static/js/main.js](static/js/main.js) with `http://127.0.0.1:5000` in your local copy. Keep that change local.

Start the API in the project folder.

```powershell
.\.venv\Scripts\python.exe -m flask --app app run
```

In a second terminal in the same folder, serve the frontend on loopback.

```powershell
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8000/). Use a sample name such as Demo. On macOS or Linux use `python3` instead of `py` and `.venv/bin/python` for the virtual environment.

## How the full app works

- **Assessment** — Flask validates the four ratings, computes the score and saves the assessment in SQLite.
- **Feedback** — The app can use a local Ollama server with `llama3.2:3b`. With Ollama installed, run `ollama pull llama3.2:3b` and start the server. Built-in recommendations handle unavailable models and Render deployments.
- **Progress** — The preparation checklist stays in browser storage. The history view reads saved assessments from the server.

> **Use sample data only.** The full app shares assessment history across visitors. Avoid entering personal information or committing the generated `students.db`. The standalone demo never accesses history.

Built by [Adrees Raza Tak](https://github.com/adrees07).
