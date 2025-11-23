export function Button(text, onClick) {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = text;
    btn.onclick = onClick;
    return btn;
}
