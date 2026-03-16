const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

function sendMessage() {

    let message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    userInput.value = "";

    setTimeout(() => {
        let reply = botReply(message);
        addMessage(reply, "bot");
    }, 800);

}

function addMessage(text, type) {

    let msg = document.createElement("div");
    msg.classList.add("message", type);
    msg.innerText = text;

    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;

}

function botReply(input) {

    input = input.toLowerCase();

    if (input.includes("hello") || input.includes("hi"))
        return "Hello! I'm Jarvis AI 🤖";

    if (input.includes("your name"))
        return "My name is Jarvis AI.";

    if (input.includes("who created you"))
        return "I was created by Yash for a hackathon project 🚀";

    if (input.includes("bye"))
        return "Goodbye! Have a great day.";

    return "I'm still learning. Ask me something else!";
}

userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});