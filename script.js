
const API_URL = "https://super-duper-barnacle-vp7qpv4vrqq92wp4q-8080.app.github.dev";

const loginForm = document.getElementById("loginForm");
const switchForm = document.getElementById("switchForm");
const registerFields = document.getElementById("registerFields");
const confirmPassword = document.getElementById("confirmPassword");
const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");
const submitButton = document.getElementById("submitButton");
const message = document.getElementById("message");

let isRegister = false;

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

function switchMode(event) {
    event.preventDefault();

    isRegister = !isRegister;

    registerFields.hidden = !isRegister;
    confirmPassword.required = isRegister;

    formTitle.textContent = isRegister
        ? "Create Account"
        : "Welcome Back";

    formDescription.textContent = isRegister
        ? "Register your account."
        : "Sign in to access the secure system.";

    submitButton.textContent = isRegister ? "REGISTER" : "SIGN IN";

    switchForm.innerHTML = isRegister
        ? 'Already have an account? <a href="#" id="registerLink">Sign In</a>'
        : 'Don\'t have an account? <a href="#" id="registerLink">Register</a>';

    document.getElementById("registerLink")
        .addEventListener("click", switchMode);

    showMessage("", "");
}

document.getElementById("registerLink")
    .addEventListener("click", switchMode);

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        showMessage("Please complete all fields.", "#ff7777");
        return;
    }

    if (isRegister) {
        if (password !== confirmPassword.value) {
            showMessage("Passwords do not match.", "#ff7777");
            return;
        }

        try {
            const response = await fetch(API_URL + "/api/auth/register", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            if (response.ok) {
                showMessage(
                    "Registration successful! You can now sign in.",
                    "#45c5a0"
                );
                loginForm.reset();
                switchMode(new Event("click"));
            } else {
                showMessage(
                    "Registration failed. Username may already exist.",
                    "#ff7777"
                );
            }

        } catch (error) {
            showMessage("Cannot connect to Java backend.", "#ff7777");
        }

    } else {
        try {
            const response = await fetch(API_URL + "/api/auth/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            if (response.ok) {
                window.location.href = "dashboard.html";
            } else {
                showMessage(
                    "Invalid username or password.",
                    "#ff7777"
                );
            }

        } catch (error) {
            showMessage("Cannot connect to Java backend.", "#ff7777");
        }
    }
});
