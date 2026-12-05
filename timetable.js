document.addEventListener("DOMContentLoaded", function () {

    const timetableForm = document.getElementById("timetableForm");
    const lectureList = document.getElementById("lectureList");

    const API_URL = "http://127.0.0.1:5000/api/lectures";

    let lectures = [];

    // Load Lectures from Database
    async function loadLectures() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Could not load lectures");
            }

            lectures = await response.json();
            displayLectures();

        } catch (error) {
            alert("Backend connection failed. Please check Flask server.");
        }
    }

    // Display Lectures
    function displayLectures() {
        lectureList.innerHTML = "";

        lectures.forEach(function (lecture) {

            const item = document.createElement("li");

            item.textContent =
                lecture.day + " | " +
                lecture.subject + " | " +
                lecture.time + " ";

            // Edit Button
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", async function () {

                const newDay = prompt("Enter new day:", lecture.day);
                if (newDay === null || newDay.trim() === "") return;

                const newSubject = prompt("Enter new subject:", lecture.subject);
                if (newSubject === null || newSubject.trim() === "") return;

                const newTime = prompt("Enter new time:", lecture.time);
                if (newTime === null || newTime.trim() === "") return;

                try {
                    const response = await fetch(API_URL + "/" + lecture.id, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            day: newDay.trim(),
                            subject: newSubject.trim(),
                            time: newTime.trim()
                        })
                    });

                    if (!response.ok) throw new Error();

                    await loadLectures();

                } catch (error) {
                    alert("Could not edit lecture.");
                }
            });

            // Delete Button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async function () {

                if (!confirm("Delete this lecture?")) return;

                try {
                    const response = await fetch(API_URL + "/" + lecture.id, {
                        method: "DELETE"
                    });

                    if (!response.ok) throw new Error();

                    await loadLectures();

                } catch (error) {
                    alert("Could not delete lecture.");
                }
            });

            item.appendChild(editButton);
            item.appendChild(deleteButton);

            lectureList.appendChild(item);
        });
    }

    // Add Lecture to Database
    timetableForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const day = document.getElementById("day").value;
        const subject = document.getElementById("subject").value.trim();
        const time = document.getElementById("lectureTime").value;

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    day: day,
                    subject: subject,
                    time: time
                })
            });

            if (!response.ok) throw new Error();

            timetableForm.reset();
            await loadLectures();

            alert("Lecture saved in Database successfully!");

        } catch (error) {
            alert("Could not save lecture. Check Backend.");
        }
    });

    loadLectures();

});