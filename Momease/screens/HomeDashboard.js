import { Card } from "../components/Card.js";
import { Tracker } from "../components/Tracker.js";

export function HomeDashboard() {
    const screen = document.createElement("section");
    screen.className = "screen";

    const greeting = document.createElement("h1");
    greeting.textContent = "Hello, Mom ";

    const moodTracker = Tracker("Today's Mood", "Happy");
    const taskCard = Card("Daily Tasks", "You have 3 tasks for today.");

    screen.appendChild(greeting);
    screen.appendChild(moodTracker);
    screen.appendChild(taskCard);

    return screen;
}
