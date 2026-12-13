
import React, { useState } from "react";
import "../styles/login.css";

function Login() {

    // Switch between Login and Register
    const [showRegister, setShowRegister] = useState(false);

    // Registration input values
    const [registerName, setRegisterName] = useState("");
    const [registerEmail, setRegisterEmail] = useState("");
    const [registerPassword, setRegisterPassword] = useState("");
    const [confirmRegisterPassword, setConfirmRegisterPassword] = useState("");
    const [registerRole, setRegisterRole] = useState("");

    // Login input values
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    // SHOW REGISTRATION FORM
    function handleShowRegister(event) {
        event.preventDefault();
        setShowRegister(true);
    }

    // SHOW LOGIN FORM
    function handleShowLogin(event) {
        event.preventDefault();
        setShowRegister(false);
    }

    // REGISTRATION FUNCTION
    function handleRegister(event) {

        event.preventDefault();

        let name = registerName;
        let email = registerEmail.toLowerCase();
        let password = registerPassword;
        let confirm = confirmRegisterPassword;
        let role = registerRole;

        // Check whether passwords match
        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        // Get existing users
        let users = JSON.parse(localStorage.getItem("users") || "[]");

        // Check whether email already exists
        let existingUser = null;

        for (let i = 0; i < users.length; i++) {

            if (users[i].email === email) {
                existingUser = users[i];
                break;
            }
        }

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        // Create new user
        let newUser = {
            name: name,
            email: email,
            password: password,
            role: role
        };

        // Add user to array
        users.push(newUser);

        // Store users in localStorage
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful! Please login.");

        // Clear registration fields
        setRegisterName("");
        setRegisterEmail("");
        setRegisterPassword("");
        setConfirmRegisterPassword("");
        setRegisterRole("");

        // Show login form
        setShowRegister(false);
    }

    // LOGIN FUNCTION
    function handleLogin(event) {

        event.preventDefault();

        let email = loginEmail.toLowerCase();
        let password = loginPassword;

        // Get registered users
        let users = JSON.parse(localStorage.getItem("users") || "[]");

        // Find matching user
        let user = null;

        for (let i = 0; i < users.length; i++) {

            if (users[i].email === email &&
                users[i].password === password) {

                user = users[i];
                break;
            }
        }

        // Check whether user exists
        if (user) {

            alert("Login successful! Welcome " + user.name);

            // Store logged-in user details
            let loggedInUser = {
                name: user.name,
                email: user.email,
                role: user.role
            };

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(loggedInUser)
            );

            // Redirect based on role
            if (user.role === "student") {
                window.location.href = "/student/dashboard";
            }
            else if (user.role === "trainer") {
                window.location.href = "/trainer/dashboard";
            }

        }
        else {
            alert("Invalid email or password!");
        }
    }

    return (

        <main className="login-page">

            <section className="login-intro">

                <div className="login-brand">
                    Skill<span>Track</span>
                </div>

                <h1>
                    Real practice <br />
                    measurable progress
                </h1>

                <p>
                    Move beyond theory. Let students practice coding
                    with real challenges and learn through hands-on experience.
                </p>

            </section>

            <section className="login-form-wrap">

                {/* LOGIN FORM */}

                {!showRegister && (

                    <form className="login-card" onSubmit={handleLogin}>

                        <h2>Welcome to Platform</h2>

                        <div className="field">

                            <label htmlFor="loginEmail">Gmail Address</label>

                            <input
                                type="email"
                                id="loginEmail"
                                placeholder="name@example.com"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                required
                            />

                        </div>

                        <div className="field">

                            <label htmlFor="loginPassword">Password</label>

                            <input
                                type="password"
                                id="loginPassword"
                                placeholder="Enter your password"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                required
                            />

                        </div>

                        <button type="submit" className="login-btn">
                            Sign In
                        </button>

                        <p className="register-link">
                            Don't have an account?{" "}
                            <a href="#" onClick={handleShowRegister}>
                                Sign up
                            </a>
                        </p>

                    </form>

                )}

                {/* REGISTRATION FORM */}

                {showRegister && (

                    <form className="login-card" onSubmit={handleRegister}>

                        <h2>Create Account</h2>

                        <div className="field">

                            <label htmlFor="registerName">Full Name</label>

                            <input
                                type="text"
                                id="registerName"
                                placeholder="Enter your name"
                                value={registerName}
                                onChange={(e) => setRegisterName(e.target.value)}
                                required
                            />

                        </div>

                        <div className="field">

                            <label htmlFor="registerEmail">Gmail Address</label>

                            <input
                                type="email"
                                id="registerEmail"
                                placeholder="name@example.com"
                                value={registerEmail}
                                onChange={(e) => setRegisterEmail(e.target.value)}
                                required
                            />

                        </div>

                        <div className="field">

                            <label htmlFor="registerPassword">Password</label>

                            <input
                                type="password"
                                id="registerPassword"
                                placeholder="Create a password"
                                value={registerPassword}
                                onChange={(e) => setRegisterPassword(e.target.value)}
                                required
                            />

                        </div>

                        <div className="field">

                            <label htmlFor="confirmRegisterPassword">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                id="confirmRegisterPassword"
                                placeholder="Confirm your password"
                                value={confirmRegisterPassword}
                                onChange={(e) => setConfirmRegisterPassword(e.target.value)}
                                required
                            />

                        </div>

                        <div className="field">

                            <label htmlFor="registerRole">Select Role</label>

                            <select
                                id="registerRole"
                                value={registerRole}
                                onChange={(e) => setRegisterRole(e.target.value)}
                                required
                            >

                                <option value="">Select your role</option>
                                <option value="student">Student</option>
                                <option value="trainer">Trainer</option>

                            </select>

                        </div>

                        <button type="submit" className="login-btn">
                            Sign Up
                        </button>

                        <p className="register-link">
                            Already have an account?{" "}
                            <a href="#" onClick={handleShowLogin}>
                                Sign in
                            </a>
                        </p>

                    </form>

                )}

            </section>

        </main>

    );
}

export default Login;
