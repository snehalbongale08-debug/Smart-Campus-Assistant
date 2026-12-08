document.addEventListener("DOMContentLoaded", function () {

    // Home page navigation
    const pages = {
        "timetableCard": "timetable.html",
        "assignmentCard": "assignment.html",
        "reminderCard": "reminder.html",
        "studyPlannerCard": "study-planner.html",
        "noticeCard": "notice-board.html",
        "aiAssistantCard":"ai-assistant.html"
    };

    Object.keys(pages).forEach(function (cardId) {

        const card = document.getElementById(cardId);

        if (card) {
            card.addEventListener("click", function () {
                window.location.href = pages[cardId];
            });
        }

    });

    // Backend connection check
    const statusBox = document.createElement("div");

    statusBox.style.cssText = `
        position: fixed;
        bottom: 15px;
        right: 15px;
        padding: 10px 16px;
        border-radius: 10px;
        background: #eeeeee;
        color: #333333;
        font-size: 13px;
        z-index: 9999;
    `;

    statusBox.textContent = "Checking Backend...";
    document.body.appendChild(statusBox);

    fetch("http://127.0.0.1:5000/api/status")
        .then(response => response.json())
        .then(data => {
            statusBox.textContent = "🟢 Backend Connected";
            statusBox.style.background = "#d1fae5";
            statusBox.style.color = "#065f46";
        })
        .catch(error => {
            statusBox.textContent = "🔴 Backend Disconnected";
            statusBox.style.background = "#fee2e2";
            statusBox.style.color = "#991b1b";
        });

});