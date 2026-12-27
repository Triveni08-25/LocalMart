
import React, { useState } from "react";
import API from "../api/axios";

function AuthPage({ onAuthenticated, onHome }) {
    const [mode, setMode] = useState("login");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        mobile: "",
        password: ""
    });

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const endpoint =
                mode === "signup" ? "/auth/signup" : "/auth/login";

            const data =
                mode === "signup"
                    ? form
                    : {
                        email: form.email,
                        password: form.password
                    };

            const response = await API.post(endpoint, data);

            localStorage.setItem(
                "localmart-token",
                response.data.token
            );

            onAuthenticated(response.data.user);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const changeMode = (nextMode) => {
        setMode(nextMode);
        setMessage("");
    };

    return (
        <div className="account-page">
            <div className="account-card">
                <h1>LocalMart</h1>
                <p className="account-subtitle">
                    Your Local Marketplace
                </p>

                <div className="auth-tabs">
                    <button
                        className={mode === "login" ? "auth-active" : ""}
                        onClick={() => changeMode("login")}
                        type="button"
                    >
                        Login
                    </button>

                    <button
                        className={mode === "signup" ? "auth-active" : ""}
                        onClick={() => changeMode("signup")}
                        type="button"
                    >
                        Sign Up
                    </button>
                </div>

                <h2>
                    {mode === "login"
                        ? "Welcome Back!"
                        : "Create Your Account"}
                </h2>

                {message && (
                    <p className="auth-message">{message}</p>
                )}

                <form onSubmit={handleSubmit}>
                    {mode === "signup" && (
                        <>
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />

                            <label>Mobile Number</label>
                            <input
                                type="tel"
                                name="mobile"
                                value={form.mobile}
                                onChange={handleChange}
                                placeholder="10-digit mobile number"
                                maxLength="10"
                                required
                            />
                        </>
                    )}

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Minimum 8 characters"
                        minLength="8"
                        required
                    />

                    <button
                        type="submit"
                        className="account-submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : mode === "login"
                                ? "Login"
                                : "Create Account"}
                    </button>
                </form>

                <button
                    className="account-home-button"
                    onClick={onHome}
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default AuthPage;
