export function Signup() {
    const screen = document.createElement("section");
    screen.className = "screen";

    screen.innerHTML = `
        <h1>Create Account</h1>
        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button class="btn">Sign Up</button>
    `;
    return screen;
}
