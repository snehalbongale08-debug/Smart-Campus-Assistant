const sendButton = document.getElementById("sendQuestion");
const questionInput = document.getElementById("userQuestion");
const chatMessages = document.getElementById("chatMessages");

async function sendQuestion() {
    const question = questionInput.value.trim();

    if (!question) {
        alert("Please enter your question!");
        return;
    }

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";

    const userName = document.createElement("strong");
    userName.textContent = "You";

    const userText = document.createElement("p");
    userText.textContent = question;

    userMessage.append(userName, userText);
    chatMessages.appendChild(userMessage);

    questionInput.value = "";

    const aiMessage = document.createElement("div");
    aiMessage.className = "ai-message";

    const aiName = document.createElement("strong");
    aiName.textContent = "AI Assistant";

    const aiText = document.createElement("p");
    aiText.textContent = "Thinking...";

    aiMessage.append(aiName, aiText);
    chatMessages.appendChild(aiMessage);

    chatMessages.scrollTop = chatMessages.scrollHeight;
    sendButton.disabled = true;

    try {
        const response = await fetch("http://127.0.0.1:5000/api/ai-assistant", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        aiText.textContent = data.answer || "No answer received.";

    } catch (error) {
        aiText.textContent = "Sorry! AI service is not available. Please check that Flask and Ollama are running.";
        console.error(error);
    }

    sendButton.disabled = false;
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendButton.addEventListener("click", sendQuestion);

questionInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendQuestion();
    }
});