import { Button } from "../components/Button.js";

export function Onboarding() {
    const screen = document.createElement("section");
    screen.className = "screen";

    const title = document.createElement("h1");
    title.textContent = "Welcome to Momease";

    const nextBtn = Button("Get Started", () => {
        alert("Move to Login screen");
    });

    screen.appendChild(title);
    screen.appendChild(nextBtn);

    return screen;
}
