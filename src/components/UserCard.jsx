import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const UserCard = ({ user }) => {
    const { theme } = useContext(ThemeContext);

    if (!user) return null;

    return (
        <div style={{
            border: theme === "light" ? "1px solid #ddd" : "1px solid #444",
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: theme === "light" ? "white" : "#2c3e50",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            transition: "transform 0.2s",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center"
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
            <img
                src={user.avatar}
                alt={`${user.first_name} ${user.last_name}`}
                style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `4px solid ${theme === "light" ? "#007bff" : "#1abc9c"}`,
                    marginBottom: "15px"
                }}
            />

            <h3 style={{
                margin: "10px 0 5px 0",
                color: theme === "light" ? "#333" : "#fff"
            }}>
                {user.first_name} {user.last_name}
            </h3>

            <p style={{
                margin: "0 0 10px 0",
                color: theme === "light" ? "#666" : "#bbb",
                fontSize: "14px"
            }}>
                📧 {user.email}
            </p>

            {user.phone && (
                <p style={{
                    margin: "0 0 10px 0",
                    color: theme === "light" ? "#666" : "#bbb",
                    fontSize: "14px"
                }}>
                    📞 {user.phone}
                </p>
            )}

            {user.location && (
                <p style={{
                    margin: "0 0 15px 0",
                    color: theme === "light" ? "#666" : "#bbb",
                    fontSize: "14px"
                }}>
                    📍 {user.location}
                </p>
            )}

            <Link
                to={`/users/${user.id}`}
                style={{
                    display: "inline-block",
                    padding: "8px 20px",
                    backgroundColor: theme === "light" ? "#007bff" : "#1abc9c",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "5px",
                    fontWeight: "bold",
                    marginTop: "10px",
                    transition: "background-color 0.3s"
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme === "light" ? "#0056b3" : "#16a085";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = theme === "light" ? "#007bff" : "#1abc9c";
                }}
            >
                View Profile
            </Link>
        </div>
    );
};

export default UserCard;