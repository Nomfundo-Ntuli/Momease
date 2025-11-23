export function Tabs(items) {
    const container = document.createElement("div");
    container.className = "tabs";

    items.forEach(tab => {
        const t = document.createElement("button");
        t.textContent = tab;
        t.className = "tab-item";
        container.appendChild(t);
    });

    return container;
}
