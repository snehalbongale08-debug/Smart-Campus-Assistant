document.addEventListener("DOMContentLoaded", function () {

    const studyPlannerForm = document.getElementById("studyPlannerForm");
    const studyPlanResult = document.getElementById("studyPlanResult");

    const API_URL = "http://127.0.0.1:5000/api/study-plans";

    let studyPlans = [];

    async function loadStudyPlans() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error();

            studyPlans = await response.json();
            displayStudyPlans();

        } catch (error) {
            alert("Backend connection failed. Please check Flask server.");
        }
    }

    function displayStudyPlans() {
        studyPlanResult.innerHTML = "<h2>Your Saved Study Plans</h2>";

        if (studyPlans.length === 0) {
            studyPlanResult.innerHTML += "<p>No study plans saved yet.</p>";
            return;
        }

        studyPlans.forEach(function (plan) {

            const item = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = plan.subject + " - " + plan.topic;

            const schedule = document.createElement("p");
            schedule.textContent =
                "Study: " + plan.study_time + " minutes | " +
                "Revision: " + plan.revision_time + " minutes | " +
                "Break: " + plan.break_time + " minutes";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", async function () {

                const newSubject = prompt("Enter subject:", plan.subject);
                if (newSubject === null || newSubject.trim() === "") return;

                const newTopic = prompt("Enter topic:", plan.topic);
                if (newTopic === null || newTopic.trim() === "") return;

                const newHours = prompt("Enter study hours:", plan.hours);
                if (newHours === null || newHours.trim() === "") return;

                try {
                    const response = await fetch(API_URL + "/" + plan.id, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            subject: newSubject.trim(),
                            topic: newTopic.trim(),
                            hours: Number(newHours)
                        })
                    });

                    if (!response.ok) throw new Error();
                    await loadStudyPlans();

                } catch (error) {
                    alert("Could not edit study plan.");
                }
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async function () {

                if (!confirm("Delete this study plan?")) return;

                try {
                    const response = await fetch(API_URL + "/" + plan.id, {
                        method: "DELETE"
                    });

                    if (!response.ok) throw new Error();
                    await loadStudyPlans();

                } catch (error) {
                    alert("Could not delete study plan.");
                }
            });

            item.appendChild(title);
            item.appendChild(schedule);
            item.appendChild(editButton);
            item.appendChild(deleteButton);

            studyPlanResult.appendChild(item);
        });
    }

    studyPlannerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const subject = document.getElementById("studySubject").value.trim();
        const topic = document.getElementById("studyTopic").value.trim();
        const hours = Number(document.getElementById("studyHours").value);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    subject: subject,
                    topic: topic,
                    hours: hours
                })
            });

            if (!response.ok) throw new Error();

            studyPlannerForm.reset();
            await loadStudyPlans();

            alert("Study Plan saved in Database successfully!");

        } catch (error) {
            alert("Could not save study plan. Check Backend.");
        }
    });

    loadStudyPlans();

});