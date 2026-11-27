document.addEventListener("DOMContentLoaded", function () {
    // Input elements
    const studentNameInput = document.getElementById("studentName");
    const programmingInput = document.getElementById("programming");
    const communicationInput = document.getElementById("communication");
    const problemSolvingInput = document.getElementById("problemSolving");
    const technicalKnowledgeInput = document.getElementById("technicalKnowledge");

    // Buttons and result elements
    const analyzeButton = document.getElementById("analyzeButton");
    const resetButton = document.getElementById("resetButton");
    const resultCard = document.getElementById("resultCard");
    const errorMessage = document.getElementById("errorMessage");

    const scoreDisplay = document.getElementById("scoreDisplay");
    const totalPointsDisplay = document.getElementById("totalPointsDisplay");
    const progressFill = document.getElementById("progressFill");
    const levelDisplay = document.getElementById("levelDisplay");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const feedbackDisplay = document.getElementById("feedbackDisplay");
    const recommendationDisplay = document.getElementById("recommendationDisplay");
    const strongestSkillDisplay = document.getElementById("strongestSkillDisplay");
    const summaryDisplay = document.getElementById("summaryDisplay");

    // Individual skill score elements
    const skillValueElements = [
        document.getElementById("programmingValue"),
        document.getElementById("communicationValue"),
        document.getElementById("problemSolvingValue"),
        document.getElementById("technicalKnowledgeValue")
    ];

    // Individual skill improvement tips
    const skillTipElements = [
        document.getElementById("programmingTip"),
        document.getElementById("communicationTip"),
        document.getElementById("problemSolvingTip"),
        document.getElementById("technicalKnowledgeTip")
    ];

    // Individual skill progress bars
    const skillFillElements = [
        document.getElementById("programmingFill"),
        document.getElementById("communicationFill"),
        document.getElementById("problemSolvingFill"),
        document.getElementById("technicalKnowledgeFill")
    ];

    // Skill status labels
    const skillStatusElements = [
        document.getElementById("programmingStatus"),
        document.getElementById("communicationStatus"),
        document.getElementById("problemSolvingStatus"),
        document.getElementById("technicalKnowledgeStatus")
    ];

    const skillNames = [
        "Programming",
        "Communication",
        "Problem Solving",
        "Technical Knowledge"
    ];

    const recommendations = [
        "Practise coding problems and learn data structures.",
        "Practise speaking, group discussions, and interview answers.",
        "Solve logical reasoning questions and aptitude problems.",
        "Revise databases, operating systems, computer networks, and core MCA subjects."
    ];

    // Analyze button
    analyzeButton.addEventListener("click", async function () {
        const studentName = studentNameInput.value.trim();

        const rawScores = [
            programmingInput.value,
            communicationInput.value,
            problemSolvingInput.value,
            technicalKnowledgeInput.value
        ];

        
        for (let i = 0; i < rawScores.length; i++) {
            if (rawScores[i].trim() === "") {
                showError("Please enter a score for all four skills.");
                return;
            }

            const score = Number(rawScores[i]);

            if (!Number.isInteger(score) || score < 1 || score > 10) {
                showError("Each skill score must be a whole number from 1 to 10.");
                return;
            }
        }

        if (studentName.trim() === "") {
            showError("Please enter the student's name.");
            return;
        }


        const skills = rawScores.map(Number);

        // Personalized improvement tips
        const improvementTips = [
            skills[0] >= 8
                ? "Excellent! Practise advanced coding problems."
                : "Practise coding problems and learn data structures.",

            skills[1] >= 8
                ? "Excellent! Keep practising presentations and interviews."
                : "Practise mock interviews and group discussions.",

            skills[2] >= 8
                ? "Excellent! Challenge yourself with complex problems."
                : "Start with basic aptitude and logical reasoning questions.",

            skills[3] >= 8
                ? "Excellent! Practise technical interview questions."
                : "Revise core subjects such as DBMS, operating systems, and computer networks."
        ];

        for (let i = 0; i < skillTipElements.length; i++) {
            if (skillTipElements[i]) {
                skillTipElements[i].textContent = improvementTips[i];
            }
        }

        errorMessage.textContent = "";
        resultCard.style.display = "block";

        // Calculate skill scroes to python flask backend
        // Send skill scores to Python Flask backend
    let apiResult;

    try {
    const response = await fetch("https://ai-readniess-tracker.onrender.com/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            studentName:studentName,
            programming: skills[0],
            communication: skills[1],
            problemSolving: skills[2],
            technicalKnowledge: skills[3]
        })
    });

    if (!response.ok) {
        throw new Error("Backend analysis failed.");
    }

    apiResult = await response.json();

    } catch (error) {
    showError("Backend error: " + error.message);
    return;
    }

    const total = apiResult.totalPoints;
    const percentage = Math.round(apiResult.overallScore);
        
    function showError(message) {
    errorMessage.textContent = message;
    resultCard.style.display = "none";
    }
        scoreDisplay.textContent = percentage + "/100";
        totalPointsDisplay.textContent = total + "/40";

        
// Load AI feedback separately
async function loadAIFeedback() {
    try {
        feedbackDisplay.textContent =
            "Generating personalized recommendations...";

        const response = await fetch(
            "https://ai-readniess-tracker.onrender.com/ai-feedback",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    programming: Number(skills[0]),
                    communication: Number(skills[1]),
                    problemSolving: Number(skills[2]),
                    technicalKnowledge: Number(skills[3])
                })
            }
        );

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();

        if (!data.aiFeedback) {
            throw new Error("No feedback received");
        }

        feedbackDisplay.style.whiteSpace = "pre-wrap";
        feedbackDisplay.textContent = data.aiFeedback;

    } catch (error) {
        console.error("AI Feedback Error:", error);

        feedbackDisplay.textContent =
            "Could not load recommendations: " + error.message;
    }
}

loadAIFeedback();


        welcomeMessage.textContent =
            "Welcome, " + studentName + "! Here is your placement readiness report.";

        // Update individual scores, bars, and status indicators
        for (let i = 0; i < skills.length; i++) {
            skillValueElements[i].textContent = skills[i] + "/10";
            skillFillElements[i].style.width = (skills[i] * 10) + "%";

            if (skills[i] >= 8) {
                skillStatusElements[i].textContent = "Strong";
                skillStatusElements[i].className = "skill-status status-strong";
            } else if (skills[i] >= 5) {
                skillStatusElements[i].textContent = "Moderate";
                skillStatusElements[i].className = "skill-status status-moderate";
            } else {
                skillStatusElements[i].textContent = "Needs Practice";
                skillStatusElements[i].className =
                    "skill-status status-needs-practice";
            }
        }

        // Determine overall readiness
        let level;
        let feedback;
        let summary;
        let progressClass;
        let levelClass;

        if (percentage >= 80) {
            level = "Placement Ready";
            feedback = "Excellent work! You are well prepared for placement.";
            summary = "Your overall performance is excellent. Keep practising to maintain your skills.";
            progressClass = "progress-excellent";
            levelClass = "level-excellent";
        } else if (percentage >= 60) {
            level = "Almost Ready";
            feedback = "Good progress! Improve your weaker skills to become placement ready.";
            summary = "You have a good foundation. Focus on improving your weaker areas.";
            progressClass = "progress-good";
            levelClass = "level-good";
        } else {
            level = "Needs Improvement";
            feedback = "Keep practising to strengthen your technical and communication skills.";
            summary = "You need more preparation. Follow a regular practice schedule and track your progress.";
            progressClass = "progress-needs-improvement";
            levelClass = "level-needs-improvement";
        }

        levelDisplay.textContent = level;
        levelDisplay.className = levelClass;
        feedbackDisplay.textContent = feedback;
        summaryDisplay.textContent = summary;

        progressFill.style.width = percentage + "%";
        progressFill.classList.remove(
            "progress-excellent",
            "progress-good",
            "progress-needs-improvement"
        );
        progressFill.classList.add(progressClass);

        // Find strongest and weakest skills
        let strongestIndex = 0;
        let weakestIndex = 0;

        for (let i = 1; i < skills.length; i++) {
            if (skills[i] > skills[strongestIndex]) {
                strongestIndex = i;
            }

            if (skills[i] < skills[weakestIndex]) {
                weakestIndex = i;
            }
        }

        strongestSkillDisplay.textContent =
            "Your strongest skill is " + skillNames[strongestIndex] +
            " (" + skills[strongestIndex] + "/10).";

        recommendationDisplay.textContent =
            "Recommendation for " + skillNames[weakestIndex] + ": " +
            recommendations[weakestIndex];

        // Highlight the weakest skill
        document.querySelectorAll(".skill").forEach(function (section) {
            section.classList.remove("weakest-skill");
        });

        skillFillElements.forEach(function (fill) {
            fill.classList.remove("weakest-skill-bar");
        });

        const skillSections = document.querySelectorAll(".skill");

        if (skillSections[weakestIndex]) {
            skillSections[weakestIndex].classList.add("weakest-skill");
        }

        skillFillElements[weakestIndex].classList.add("weakest-skill-bar");
    });

    // Show validation errors
    function showError(message) {
        errorMessage.textContent = message;
        resultCard.style.display = "none";
    }

    // Reset button
    resetButton.addEventListener("click", function () {
        studentNameInput.value = "";
        programmingInput.value = "";
        communicationInput.value = "";
        problemSolvingInput.value = "";
        technicalKnowledgeInput.value = "";

        errorMessage.textContent = "";
        resultCard.style.display = "none";

        scoreDisplay.textContent = "0/100";
        totalPointsDisplay.textContent = "0/40";
        progressFill.style.width = "0%";
        progressFill.classList.remove(
            "progress-excellent",
            "progress-good",
            "progress-needs-improvement"
        );

        levelDisplay.textContent = "";
        levelDisplay.className = "";
        welcomeMessage.textContent = "";
        feedbackDisplay.textContent = "";
        recommendationDisplay.textContent = "";
        strongestSkillDisplay.textContent = "";
        summaryDisplay.textContent = "";

        skillValueElements.forEach(function (element) {
            element.textContent = "0/10";
        });

        skillFillElements.forEach(function (fill) {
            fill.style.width = "0%";
            fill.classList.remove("weakest-skill-bar");
        });

        skillStatusElements.forEach(function (element) {
            element.textContent = "";
            element.className = "skill-status";
        });

        skillTipElements.forEach(function (tip) {
            if (tip) {
                tip.textContent = "";
            }
        });

        document.querySelectorAll(".skill").forEach(function (section) {
            section.classList.remove("weakest-skill");
        });
    });

    
    // Placement Preparation Checklist
    const placementTasks = document.querySelectorAll(".placement-task");
    const checklistProgress = document.getElementById("checklistProgress");
    const checklistProgressFill = document.getElementById("checklistProgressFill");

    
    // Restore saved checklist progress safely
    let savedTasks = [];

    try {
        const storedTasks = localStorage.getItem("placementTasks");
        const parsedTasks = storedTasks ? JSON.parse(storedTasks) : [];

        if (Array.isArray(parsedTasks)) {
            savedTasks = parsedTasks;
        }
    } catch (error) {
        console.warn("Could not restore checklist progress:", error);
    }


    placementTasks.forEach(function (task, index) {
        task.checked = savedTasks[index] === true;
    });

    function updateChecklistProgress() {
        let completedTasks = 0;

        placementTasks.forEach(function (task) {
            if (task.checked) {
                completedTasks++;
            }
        });
        
        const totalTasks = placementTasks.length;
        const checklistMessage = document.getElementById("checklistMessage");
        if (checklistMessage) {
                    if (totalTasks > 0 && completedTasks === totalTasks) {
                        checklistMessage.style.display = "block";
                    } else {
                        checklistMessage.style.display = "none";
                    }
                }
        const percentage = totalTasks === 0
            ? 0
            : (completedTasks / totalTasks) * 100;

        if (checklistProgress) {
            checklistProgress.textContent =
                "Tasks completed: " + completedTasks + "/" +
                totalTasks + " (" + Math.round(percentage) + "%)";
        }

        if (checklistProgressFill) {
            checklistProgressFill.style.width = percentage + "%";
        }

        // Save checked tasks in the browser
        const taskStates = Array.from(placementTasks).map(function (task) {
            return task.checked;
        });

        localStorage.setItem("placementTasks", JSON.stringify(taskStates));
    }

    // Update and save whenever a task changes
    placementTasks.forEach(function (task) {
        task.addEventListener("change", updateChecklistProgress);
    });

    
    // Clear Checklist Button
    const clearChecklistBtn = document.getElementById("clearChecklistBtn");

    if (clearChecklistBtn) {
        clearChecklistBtn.addEventListener("click", function () {
            placementTasks.forEach(function (task) {
                task.checked = false;
            });

            localStorage.removeItem("placementTasks");

            updateChecklistProgress();
        });
    }

    // Display the saved progress when the page opens
    updateChecklistProgress();

        // Display saved student assessment history
    const viewHistoryButton = document.getElementById("viewHistoryButton");
    const historyResults = document.getElementById("historyResults");

    viewHistoryButton.addEventListener("click", async function () {

        historyResults.textContent = "Loading assessment history...";

        try {
            const response  = await fetch("https://ai-readniess-tracker.onrender.com/history");

            if (!response.ok) {
                throw new Error("Failed to load history");
            }

            const data = await response.json();

            historyResults.textContent = "";

            if (data.history.length === 0) {
                historyResults.textContent = "No assessments found.";
                return;
            }

            data.history.forEach(function (record) {

                const item = document.createElement("div");
                item.className = "history-item";

                item.textContent =
                    record.student_name +
                    " | Score: " +
                    record.overall_score +
                    "/100 | Level: " +
                    record.readiness_level;

                historyResults.appendChild(item);

            });

        } catch (error) {
            historyResults.textContent = "Could not load assessment history.";
            console.error("History Error:", error);
        }

    });
});