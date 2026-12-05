document.addEventListener("DOMContentLoaded", function () {

    const noticeForm = document.getElementById("noticeForm");
    const noticeList = document.getElementById("noticeList");

    const API_URL = "http://127.0.0.1:5000/api/notices";

    let notices = [];

    async function loadNotices() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error();

            notices = await response.json();
            displayNotices();

        } catch (error) {
            alert("Backend connection failed. Please check Flask server.");
        }
    }

    function displayNotices() {
        noticeList.innerHTML = "";

        notices.forEach(function (notice) {
            const item = document.createElement("li");

            const title = document.createElement("h3");
            title.textContent = notice.title;

            const details = document.createElement("p");
            details.textContent = notice.details;

            const info = document.createElement("p");
            info.textContent = notice.category + " | " + notice.date;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", async function () {
                const newTitle = prompt("Enter notice title:", notice.title);
                if (newTitle === null || newTitle.trim() === "") return;

                const newDetails = prompt("Enter notice details:", notice.details);
                if (newDetails === null || newDetails.trim() === "") return;

                try {
                    const response = await fetch(API_URL + "/" + notice.id, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            title: newTitle.trim(),
                            category: notice.category,
                            details: newDetails.trim(),
                            date: notice.date
                        })
                    });

                    if (!response.ok) throw new Error();
                    await loadNotices();

                } catch (error) {
                    alert("Could not edit notice.");
                }
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", async function () {
                if (!confirm("Delete this notice?")) return;

                try {
                    const response = await fetch(API_URL + "/" + notice.id, {
                        method: "DELETE"
                    });

                    if (!response.ok) throw new Error();
                    await loadNotices();

                } catch (error) {
                    alert("Could not delete notice.");
                }
            });

            item.appendChild(title);
            item.appendChild(details);
            item.appendChild(info);
            item.appendChild(editButton);
            item.appendChild(deleteButton);

            noticeList.appendChild(item);
        });
    }

    noticeForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const title = document.getElementById("noticeTitle").value.trim();
        const category = document.getElementById("noticeCategory").value;
        const details = document.getElementById("noticeDetails").value.trim();
        const date = document.getElementById("noticeDate").value;

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: title,
                    category: category,
                    details: details,
                    date: date
                })
            });

            if (!response.ok) throw new Error();

            noticeForm.reset();
            await loadNotices();
            alert("Notice saved in Database successfully!");

        } catch (error) {
            alert("Could not save notice. Check Backend.");
        }
    });

    loadNotices();
});