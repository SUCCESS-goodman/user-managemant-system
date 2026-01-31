import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            borderBottom: "1px solid #ccc"
        }}>
            {/* Left side - Empty div for spacing */}
            <div style={{ width: "100px" }}></div>

            {/* Center - Navigation Links */}
            <div style={{
                display: "flex",
                gap: "30px",
                justifyContent: "center",
                flex: 1
            }}>
                <Link
                    to="/"
                    style={{
                        textDecoration: "none",
                        fontWeight: "bold",
                        fontSize: "18px",
                        padding: "8px 16px",
                        borderRadius: "4px",
                        transition: "all 0.3s ease"
                    }}
                    className="nav-link"
                >
                    Home
                </Link>
                <Link
                    to="/users"
                    style={{
                        textDecoration: "none",
                        fontWeight: "bold",
                        fontSize: "18px",
                        padding: "8px 16px",
                        borderRadius: "4px",
                        transition: "all 0.3s ease"
                    }}
                    className="nav-link"
                >
                    Users
                </Link>
                <Link
                    to="/settings"
                    style={{
                        textDecoration: "none",
                        fontWeight: "bold",
                        fontSize: "18px",
                        padding: "8px 16px",
                        borderRadius: "4px",
                        transition: "all 0.3s ease"
                    }}
                    className="nav-link"
                >
                    Settings
                </Link>
            </div>

            {/* Right side - Theme Toggle Button */}
            <div style={{ width: "100px", display: "flex", justifyContent: "flex-end" }}>
                <button
                    onClick={toggleTheme}
                    style={{
                        background: "none",
                        border: "1px solid #007bff",
                        color: "#007bff",
                        padding: "8px 16px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        fontSize: "14px",
                        transition: "all 0.3s ease"
                    }}
                    className="theme-toggle-btn"
                >
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;