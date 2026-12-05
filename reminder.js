document.addEventListener("DOMContentLoaded", function () {

    const reminderForm = document.getElementById("reminderForm");
    const reminderList = document.getElementById("reminderList");

    const API_URL = "http://127.0.0.1:5000/api/reminders";

    let reminders = [];

    // Load Reminders from Database
    async function loadReminders() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Could not load reminders");
            }

            reminders = await response.json();
            displayReminders();

        } catch (error) {
            alert("Backend connection failed. Please check Flask server.");
        }
    }

    // Display Reminders
    function displayReminders() {
        reminderList.innerHTML = "";

        reminders.forEach(function (reminder) {

            const item = document.createElement("li");

            item.textContent =
                reminder.title + " | " +
                reminder.date + " | " +
                reminder.time + " ";

            // Edit Button
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", async function () {

                const newTitle = prompt(
                    "Enter reminder title:",
                    reminder.title
                );

                if (newTitle === null || newTitle.trim() === "") return;

                const newDate = prompt(
                    "Enter date (YYYY-MM-DD):",
                    reminder.date
                );

                if (newDate === null || newDate.trim() === "") return;

                const newTime = prompt(
                    "Enter time (HH:MM):",
                    reminder.time
                );

                if (newTime === null || newTime.trim() === "") return;

                try {
                    const response = await fetch(
                        API_URL + "/" + reminder.id,
                        {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                title: newTitle.trim(),
                                date: newDate.trim(),
                                time: newTime.trim()
                            })
                        }
                    );

                    if (!response.ok) throw new Error();

                    await loadReminders();

                } catch (error) {
                    alert("Could not edit reminder.");
                }
            });

            // Delete Button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async function () {

                if (!confirm("Delete this reminder?")) return;

                try {
                    const response = await fetch(
                        API_URL + "/" + reminder.id,
                        {
                            method: "DELETE"
                        }
                    );

                    if (!response.ok) throw new Error();

                    await loadReminders();

                } catch (error) {
                    alert("Could not delete reminder.");
                }
            });

            item.appendChild(editButton);
            item.appendChild(deleteButton);

            reminderList.appendChild(item);
        });
    }

    // Add Reminder to Database
    reminderForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const title = document.getElementById("reminderTitle").value.trim();
        const date = document.getElementById("reminderDate").value;
        const time = document.getElementById("reminderTime").value;

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    date: date,
                    time: time
                })
            });

            if (!response.ok) throw new Error();

            reminderForm.reset();
            await loadReminders();

            alert("Reminder saved in Database successfully!");

        } catch (error) {
            alert("Could not save reminder. Check Backend.");
        }
    });

    loadReminders();

});