document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // SMART TIMETABLE
    // ==============================

    const timetableCard = document.getElementById("timetableCard");
    const timetableSection = document.getElementById("timetableSection");
    const closeButton = document.getElementById("closeTimetable");
    const timetableForm = document.getElementById("timetableForm");
    const lectureList = document.getElementById("lectureList");

    let lectures = JSON.parse(
        localStorage.getItem("campusLectures") || "[]"
    );

    function saveLectures() {
        localStorage.setItem("campusLectures", JSON.stringify(lectures));
    }

    function displayLectures() {
        lectureList.innerHTML = "";

        lectures.forEach(function (lecture, index) {
            const item = document.createElement("li");

            item.textContent =
                lecture.day + " | " +
                lecture.subject + " | " +
                lecture.time + " ";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function () {
                const newSubject = prompt("Enter new subject:", lecture.subject);
                if (newSubject === null || newSubject.trim() === "") return;

                const newTime = prompt("Enter new time (HH:MM):", lecture.time);
                if (newTime === null || newTime.trim() === "") return;

                lectures[index].subject = newSubject.trim();
                lectures[index].time = newTime.trim();

                saveLectures();
                displayLectures();
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {
                lectures.splice(index, 1);
                saveLectures();
                displayLectures();
            });

            item.appendChild(editButton);
            item.appendChild(deleteButton);
            lectureList.appendChild(item);
        });
    }

    timetableCard.addEventListener("click", function () {
    window.location.href = "timetable.html";
});
    timetableForm.addEventListener("submit", function (event) {
        event.preventDefault();

        lectures.push({
            day: document.getElementById("day").value,
            subject: document.getElementById("subject").value.trim(),
            time: document.getElementById("lectureTime").value
        });

        saveLectures();
        displayLectures();
        timetableForm.reset();

        alert("Lecture saved successfully!");
    });

    closeButton.addEventListener("click", function () {
        timetableSection.style.display = "none";
    });

    displayLectures();


    // ==============================
    // ASSIGNMENT TRACKER
    // ==============================

    const assignmentCard = document.getElementById("assignmentCard");
    const assignmentSection = document.getElementById("assignmentSection");
    const assignmentForm = document.getElementById("assignmentForm");
    const assignmentList = document.getElementById("assignmentList");
    const closeAssignments = document.getElementById("closeAssignments");

    let assignments = JSON.parse(
        localStorage.getItem("campusAssignments") || "[]"
    );

    function saveAssignments() {
        localStorage.setItem("campusAssignments", JSON.stringify(assignments));
    }

    function displayAssignments() {
        assignmentList.innerHTML = "";

        assignments.forEach(function (assignment, index) {
            const item = document.createElement("li");

            item.textContent =
                assignment.name + " | " +
                assignment.subject + " | " +
                assignment.date + " | " +
                assignment.status + " ";

            const statusButton = document.createElement("button");
            statusButton.textContent = "Change Status";

            statusButton.addEventListener("click", function () {
                assignment.status =
                    assignment.status === "Pending" ? "Completed" : "Pending";

                saveAssignments();
                displayAssignments();
            });

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function () {
                const newName = prompt("Assignment name:", assignment.name);
                if (newName === null || newName.trim() === "") return;

                const newSubject = prompt("Subject:", assignment.subject);
                if (newSubject === null || newSubject.trim() === "") return;

                const newDate = prompt(
                    "Submission date (YYYY-MM-DD):",
                    assignment.date
                );
                if (newDate === null || newDate.trim() === "") return;

                assignment.name = newName.trim();
                assignment.subject = newSubject.trim();
                assignment.date = newDate.trim();

                saveAssignments();
                displayAssignments();
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {
                assignments.splice(index, 1);
                saveAssignments();
                displayAssignments();
            });

            item.appendChild(statusButton);
            item.appendChild(editButton);
            item.appendChild(deleteButton);
            assignmentList.appendChild(item);
        });
    }

    assignmentCard.addEventListener("click", function () {
        window.location.href="assignment.html";
    });

    assignmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        assignments.push({
            name: document.getElementById("assignmentName").value.trim(),
            subject: document.getElementById("assignmentSubject").value.trim(),
            date: document.getElementById("assignmentDate").value,
            status: "Pending"
        });

        saveAssignments();
        displayAssignments();
        assignmentForm.reset();

        alert("Assignment added successfully!");
    });

    closeAssignments.addEventListener("click", function () {
        assignmentSection.style.display = "none";
    });

    displayAssignments();


    // ==============================
    // SMART REMINDERS
    // ==============================

    const reminderCard = document.getElementById("reminderCard");
    const reminderSection = document.getElementById("reminderSection");
    const reminderForm = document.getElementById("reminderForm");
    const reminderList = document.getElementById("reminderList");
    const closeReminders = document.getElementById("closeReminders");

    let reminders = JSON.parse(
        localStorage.getItem("campusReminders") || "[]"
    );

    function saveReminders() {
        localStorage.setItem("campusReminders", JSON.stringify(reminders));
    }

    function displayReminders() {
        reminderList.innerHTML = "";

        reminders.forEach(function (reminder, index) {
            const item = document.createElement("li");

            item.textContent =
                reminder.title + " | " +
                reminder.date + " | " +
                reminder.time + " ";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function () {
                const newTitle = prompt("Reminder title:", reminder.title);
                if (newTitle === null || newTitle.trim() === "") return;

                const newDate = prompt("Date (YYYY-MM-DD):", reminder.date);
                if (newDate === null || newDate.trim() === "") return;

                const newTime = prompt("Time (HH:MM):", reminder.time);
                if (newTime === null || newTime.trim() === "") return;

                reminders[index].title = newTitle.trim();
                reminders[index].date = newDate.trim();
                reminders[index].time = newTime.trim();

                saveReminders();
                displayReminders();
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {
                reminders.splice(index, 1);
                saveReminders();
                displayReminders();
            });

            item.appendChild(editButton);
            item.appendChild(deleteButton);
            reminderList.appendChild(item);
        });
    }

    reminderCard.addEventListener("click", function () {
        window.location.href = "reminder.html";
    });

    reminderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        reminders.push({
            title: document.getElementById("reminderTitle").value.trim(),
            date: document.getElementById("reminderDate").value,
            time: document.getElementById("reminderTime").value
        });

        saveReminders();
        displayReminders();
        reminderForm.reset();

        alert("Reminder saved successfully!");
    });

    closeReminders.addEventListener("click", function () {
        reminderSection.style.display = "none";
    });

    displayReminders();

});


// ==============================
// AI STUDY PLANNER
// ==============================

const studyPlannerCard = document.getElementById("studyPlannerCard");
const studyPlannerSection = document.getElementById("studyPlannerSection");
const studyPlannerForm = document.getElementById("studyPlannerForm");
const studyPlanResult = document.getElementById("studyPlanResult");
const closeStudyPlanner = document.getElementById("closeStudyPlanner");

// Open Study Planner
studyPlannerCard.addEventListener("click", function () {
       window.location.href = "study-planner.html";
});

// Generate Study Plan
studyPlannerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const subject = document.getElementById("studySubject").value.trim();
    const topic = document.getElementById("studyTopic").value.trim();
    const hours = Number(document.getElementById("studyHours").value);

    const totalMinutes = hours * 60;
    const studyMinutes = Math.floor(totalMinutes * 0.7);
    const revisionMinutes = Math.floor(totalMinutes * 0.2);
    const breakMinutes = totalMinutes - studyMinutes - revisionMinutes;

    studyPlanResult.innerHTML = `
        <h3>Your Smart Study Plan</h3>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Topic:</strong> ${topic}</p>
        <ul>
            <li>Study and understand: ${studyMinutes} minutes</li>
            <li>Revision: ${revisionMinutes} minutes</li>
            <li>Break time: ${breakMinutes} minutes</li>
        </ul>
        <p>All the best with your studies!</p>
    `;
});

// Close Study Planner
closeStudyPlanner.addEventListener("click", function () {
    studyPlannerSection.style.display = "none";
});

// ==============================
// DIGITAL NOTICE BOARD
// ==============================

const noticeCard = document.getElementById("noticeCard");
const noticeSection = document.getElementById("noticeSection");
const noticeForm = document.getElementById("noticeForm");
const noticeList = document.getElementById("noticeList");
const closeNotices = document.getElementById("closeNotices");

// Load saved notices
let notices = JSON.parse(
    localStorage.getItem("campusNotices") || "[]"
);

// Save notices
function saveNotices() {
    localStorage.setItem(
        "campusNotices",
        JSON.stringify(notices)
    );
}

// Display notices
function displayNotices() {
    noticeList.innerHTML = "";

    notices.forEach(function (notice, index) {
        const item = document.createElement("li");

        item.textContent =
            notice.title + " | " +
            notice.category + " | " +
            notice.date + " | " +
            notice.details + " ";

        // Edit Button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function () {
            const newTitle = prompt("Notice title:", notice.title);
            if (newTitle === null || newTitle.trim() === "") return;

            const newDetails = prompt("Notice details:", notice.details);
            if (newDetails === null || newDetails.trim() === "") return;

            notices[index].title = newTitle.trim();
            notices[index].details = newDetails.trim();

            saveNotices();
            displayNotices();
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            notices.splice(index, 1);
            saveNotices();
            displayNotices();
        });

        item.appendChild(editButton);
        item.appendChild(deleteButton);

        noticeList.appendChild(item);
    });
}

// Open Notice Board
noticeCard.addEventListener("click", function () {
    window.location.href = "notice-board.html";
 
});

// Add Notice
noticeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    notices.push({
        title: document.getElementById("noticeTitle").value.trim(),
        category: document.getElementById("noticeCategory").value,
        details: document.getElementById("noticeDetails").value.trim(),
        date: document.getElementById("noticeDate").value
    });

    saveNotices();
    displayNotices();
    noticeForm.reset();

    alert("Notice added successfully!");
});

// Close Notice Board
closeNotices.addEventListener("click", function () {
    noticeSection.style.display = "none";
});

// Show saved notices
displayNotices();