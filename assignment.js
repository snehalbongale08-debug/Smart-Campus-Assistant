document.addEventListener("DOMContentLoaded", function () {

    const assignmentForm = document.getElementById("assignmentForm");
    const assignmentList = document.getElementById("assignmentList");

    const API_URL = "http://127.0.0.1:5000/api/assignments";

    let assignments = [];

    // Load assignments from Database
    async function loadAssignments() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Could not load assignments");
            }

            assignments = await response.json();
            displayAssignments();

        } catch (error) {
            alert("Backend connection failed. Please check Flask server.");
        }
    }

    // Display assignments
    function displayAssignments() {
        assignmentList.innerHTML = "";

        assignments.forEach(function (assignment) {

            const item = document.createElement("li");

            const details = document.createElement("span");
            details.textContent =
                assignment.name + " | " +
                assignment.subject + " | Due: " +
                assignment.date + " | " +
                (assignment.completed ? "Completed" : "Pending");

            item.appendChild(details);

            // Status button
            const statusButton = document.createElement("button");
            statusButton.textContent = assignment.completed
                ? "Mark Pending"
                : "Mark Completed";

            statusButton.addEventListener("click", async function () {
                try {
                    const response = await fetch(
                        API_URL + "/" + assignment.id + "/status",
                        {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                completed: !assignment.completed
                            })
                        }
                    );

                    if (!response.ok) throw new Error();

                    await loadAssignments();

                } catch (error) {
                    alert("Could not update assignment status.");
                }
            });

            // Edit button
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", async function () {
                const newName = prompt(
                    "Enter assignment name:",
                    assignment.name
                );

                if (newName === null || newName.trim() === "") return;

                const newSubject = prompt(
                    "Enter subject:",
                    assignment.subject
                );

                if (newSubject === null || newSubject.trim() === "") return;

                try {
                    const response = await fetch(
                        API_URL + "/" + assignment.id,
                        {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                name: newName.trim(),
                                subject: newSubject.trim()
                            })
                        }
                    );

                    if (!response.ok) throw new Error();

                    await loadAssignments();

                } catch (error) {
                    alert("Could not edit assignment.");
                }
            });

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async function () {
                if (!confirm("Delete this assignment?")) return;

                try {
                    const response = await fetch(
                        API_URL + "/" + assignment.id,
                        { method: "DELETE" }
                    );

                    if (!response.ok) throw new Error();

                    await loadAssignments();

                } catch (error) {
                    alert("Could not delete assignment.");
                }
            });

            item.appendChild(statusButton);
            item.appendChild(editButton);
            item.appendChild(deleteButton);

            assignmentList.appendChild(item);
        });
    }

    // Add assignment to Database
    assignmentForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("assignmentName").value.trim();
        const subject = document.getElementById("assignmentSubject").value.trim();
        const date = document.getElementById("assignmentDate").value;

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name,
                    subject: subject,
                    date: date
                })
            });

            if (!response.ok) throw new Error();

            assignmentForm.reset();
            await loadAssignments();

            alert("Assignment saved in Database successfully!");

        } catch (error) {
            alert("Could not save assignment. Check Backend.");
        }
    });

    loadAssignments();

});