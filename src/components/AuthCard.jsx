import { useState } from "react";
import { loginUser, registerUser } from "../api/socialApi";

function AuthCard({ onLoginSuccess }) {
    const [isRegister, setIsRegister] = useState(false);
    const [screen, setScreen] = useState("auth");
    const [form, setForm] = useState({
        username: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async () => {
        if (!form.username.trim() || !form.password.trim()) {
            alert("Please fill all fields");
            return;
        }

        if (isRegister && form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const data = isRegister
                ? await registerUser(form.username, form.password)
                : await loginUser(form.username, form.password);

            if (data.success && !isRegister) {
                onLoginSuccess({
                    id: data.userId,
                    username: data.username,
                    profilePictureUrl: data.profilePictureUrl,
                });
                return;
            }

            if (data.success && isRegister) {
                setScreen("registerSuccess");
                return;
            }

            alert(data.errorMessage || "Something went wrong");
        } catch (error) {
            alert("Server error");
        }
    };

    if (screen === "registerSuccess") {
        return (
            <div className="auth-card">
                <h2>Success</h2>
                <p>Your account was created successfully</p>
                <button
                    className="auth-button"
                    onClick={() => {
                        setIsRegister(false);
                        setScreen("auth");
                    }}
                >
                    Go to Login
                </button>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <h2>NEVA</h2>

            <input
                name="username"
                className="auth-input"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
            />

            <input
                name="password"
                type="password"
                className="auth-input"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
            />

            {isRegister && (
                <input
                    name="confirmPassword"
                    type="password"
                    className="auth-input"
                    placeholder="Confirm Password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                />
            )}

            <button type="button" className="auth-button" onClick={submit}>
                {isRegister ? "Create Account" : "Login"}
            </button>

            <p
                className="toggle-text"
                onClick={() => setIsRegister(!isRegister)}
                style={{ textAlign: "center", marginTop: "20px", cursor: "pointer" }}
            >
                {isRegister ? "Already a member? Login" : "New here? Create Account"}
            </p>
        </div>
    );
}

export default AuthCard;