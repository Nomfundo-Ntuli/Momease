export function DailyAffirmation() {
    const screen = document.createElement("section");
    screen.className = "screen";

    screen.innerHTML = `
        <h1>Daily Affirmation</h1>
        <p>You are doing amazing, mama </p>
    `;
    return screen;
}
