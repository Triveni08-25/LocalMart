
import React, { useState } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import AdminDashboard from "./components/AdminDashboard";

function App() {
    const [activePage, setActivePage] = useState("home");

    return (
        <div>
            <nav className="main-navigation">
                <h2>LocalMart</h2>

                <div className="navigation-links">
                    <button
                        className={activePage === "home" ? "active-nav" : ""}
                        onClick={() => setActivePage("home")}
                    >
                        Home
                    </button>

                    <button
                        className={activePage === "admin" ? "active-nav" : ""}
                        onClick={() => setActivePage("admin")}
                    >
                        Admin Dashboard
                    </button>
                </div>
            </nav>

            {activePage === "home" && <ProductList />}

            {activePage === "admin" && <AdminDashboard />}
        </div>
    );
}

export default App;
