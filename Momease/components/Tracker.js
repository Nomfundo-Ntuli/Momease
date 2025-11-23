export function Tracker(label, value) {
    const tracker = document.createElement("div");
    tracker.className = "tracker";

    tracker.innerHTML = `
        <p>${label}</p>
        <h2>${value}</h2>
    `;
    return tracker;
}
