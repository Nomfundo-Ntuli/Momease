export function ChatbotUI() {
    const box = document.createElement("div");
    box.className = "chatbot";

    box.innerHTML = `
        <div class="chat-header">Momease Chatbot</div>
        <div class="chat-body">How can I support you today?</div>
    `;
    return box;
}
