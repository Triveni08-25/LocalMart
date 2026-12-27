
import React, { useEffect, useState } from "react";
import "./App.css";
import "./Account.css";

import API from "./api/axios";
import ProductList from "./components/ProductList";
import AuthPage from "./components/AuthPage";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
    const [user, setUser] = useState(null);
    const [activePage, setActivePage] = useState("home");
    const [checkingLogin, setCheckingLogin] = useState(true);

    useEffect(() => {
        const checkLogin = async () => {
            const token = localStorage.getItem("localmart-token");

            if (!token) {
                setCheckingLogin(false);
                return;
            }

            try {
                const response = await API.get("/auth/me");
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem("localmart-token");
                setUser(null);
            } finally {
                setCheckingLogin(false);
            }
        };

        checkLogin();
    }, []);

    const handleAuthenticated = (loggedInUser) => {
        setUser(loggedInUser);
        setActivePage("home");
    };

    const logout = () => {
        localStorage.removeItem("localmart-token");
        setUser(null);
        setActivePage("home");
    };

    if (checkingLogin) {
        return (
            <h2 className="account-loading">
                Loading LocalMart...
            </h2>
        );
    }

    return (
        <div>
            <nav className="main-navigation">
                <h2 onClick={() => setActivePage("home")}>
                    LocalMart
                </h2>

                <div className="navigation-links">

                    <button
                        className={activePage === "home" ? "active-nav" : ""}
                        onClick={() => setActivePage("home")}
                    >
                        Home
                    </button>

                    {user && (
                        <>
                            {user.isAdmin && (
                                <button
                                    className={
                                        activePage === "admin"
                                            ? "active-nav"
                                            : ""
                                    }
                                    onClick={() => setActivePage("admin")}
                                >
                                    Admin Dashboard
                                </button>
                            )}

                            <button
                                className={
                                    activePage === "dashboard"
                                        ? "active-nav"
                                        : ""
                                }
                                onClick={() => setActivePage("dashboard")}
                            >
                                My Account
                            </button>

                            <button onClick={logout}>
                                Logout
                            </button>
                        </>
                    )}

                    {!user && (
                        <button
                            className={
                                activePage === "auth" ? "active-nav" : ""
                            }
                            onClick={() => setActivePage("auth")}
                        >
                            Login / Sign Up
                        </button>
                    )}

                </div>
            </nav>

            {activePage === "home" && (
                <ProductList
                    user={user}
                    onRequireLogin={() => setActivePage("auth")}
                />
            )}

            {activePage === "auth" && (
                <AuthPage
                    onAuthenticated={handleAuthenticated}
                    onHome={() => setActivePage("home")}
                />
            )}

            {activePage === "dashboard" && user && (
                <CustomerDashboard user={user} />
            )}

            {activePage === "admin" && user?.isAdmin && (
                <AdminDashboard />
            )}
        </div>
    );
}

export default App;
