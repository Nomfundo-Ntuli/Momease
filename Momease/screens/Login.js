export function Login() {
    const screen = document.createElement("section");
    screen.className = "screen";

    screen.innerHTML = `
        <h1>Login</h1>
        <input placeholder="Email" />
        <input placeholder="Password" type="password" />
        <button class="btn">Login</button>
    `;
    return screen;
}
