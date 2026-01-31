import { useParams } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import axios from "axios";

const UserProfile = () => {
    const { id } = useParams();
    const { theme } = useContext(ThemeContext);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);

                // Check localStorage first
                const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
                const foundUser = storedUsers.find(u => u.id === id);

                if (foundUser) {
                    setUser(foundUser);
                } else {
                    // If not found, you might want to fetch single user
                    // Note: RandomUser API doesn't support single user by ID easily
                    // So we'll show a message
                    setError("User not found in local storage");
                }
            } catch (error) {
                console.error("Error fetching user:", error);
                setError("Failed to load user profile");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) return (
        <div style={{
            textAlign: "center",
            padding: "50px",
            color: theme === "light" ? "#333" : "#fff"
        }}>
            <div style={{ fontSize: "36px", marginBottom: "20px" }}>⏳</div>
            <h3>Loading profile...</h3>
        </div>
    );

    if (error || !user) return (
        <div style={{
            textAlign: "center",
            padding: "50px",
            color: theme === "light" ? "#d32f2f" : "#ff6b6b"
        }}>
            <div style={{ fontSize: "36px", marginBottom: "20px" }}>⚠️</div>
            <h3>{error || "User not found"}</h3>
            <p>Please go back to Users page and try again.</p>
        </div>
    );

    return (
        <div style={{
            padding: "30px",
            maxWidth: "800px",
            margin: "0 auto",
            color: theme === "light" ? "#333" : "#fff"
        }}>
            <div style={{
                backgroundColor: theme === "light" ? "white" : "#2c3e50",
                borderRadius: "15px",
                padding: "40px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center"
            }}>
                <img
                    src={user.avatar}
                    alt={`${user.first_name} ${user.last_name}`}
                    style={{
                        width: "180px",
                        height: "180px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: `6px solid ${theme === "light" ? "#007bff" : "#1abc9c"}`,
                        marginBottom: "25px"
                    }}
                />

                <h1 style={{
                    margin: "0 0 10px 0",
                    fontSize: "32px"
                }}>
                    {user.first_name} {user.last_name}
                </h1>

                <div style={{
                    backgroundColor: theme === "light" ? "#f8f9fa" : "#34495e",
                    padding: "25px",
                    borderRadius: "10px",
                    width: "100%",
                    marginTop: "20px"
                }}>
                    <h3 style={{ marginTop: 0 }}>Contact Information</h3>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "15px",
                        marginTop: "15px"
                    }}>
                        <div style={{
                            textAlign: "left",
                            padding: "15px",
                            backgroundColor: theme === "light" ? "white" : "#2c3e50",
                            borderRadius: "8px"
                        }}>
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "10px"
                            }}>
                                <span style={{ fontSize: "20px" }}>📧</span>
                                <div>
                                    <div style={{
                                        fontSize: "12px",
                                        color: theme === "light" ? "#666" : "#bbb",
                                        marginBottom: "2px"
                                    }}>
                                        Email Address
                                    </div>
                                    <div style={{ fontWeight: "bold" }}>{user.email}</div>
                                </div>
                            </div>
                        </div>

                        {user.phone && (
                            <div style={{
                                textAlign: "left",
                                padding: "15px",
                                backgroundColor: theme === "light" ? "white" : "#2c3e50",
                                borderRadius: "8px"
                            }}>
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    marginBottom: "10px"
                                }}>
                                    <span style={{ fontSize: "20px" }}>📞</span>
                                    <div>
                                        <div style={{
                                            fontSize: "12px",
                                            color: theme === "light" ? "#666" : "#bbb",
                                            marginBottom: "2px"
                                        }}>
                                            Phone Number
                                        </div>
                                        <div style={{ fontWeight: "bold" }}>{user.phone}</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {user.location && (
                            <div style={{
                                textAlign: "left",
                                padding: "15px",
                                backgroundColor: theme === "light" ? "white" : "#2c3e50",
                                borderRadius: "8px"
                            }}>
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    marginBottom: "10px"
                                }}>
                                    <span style={{ fontSize: "20px" }}>📍</span>
                                    <div>
                                        <div style={{
                                            fontSize: "12px",
                                            color: theme === "light" ? "#666" : "#bbb",
                                            marginBottom: "2px"
                                        }}>
                                            Location
                                        </div>
                                        <div style={{ fontWeight: "bold" }}>{user.location}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div style={{
                    marginTop: "30px",
                    padding: "15px 30px",
                    backgroundColor: theme === "light" ? "#f8f9fa" : "#34495e",
                    borderRadius: "10px",
                    fontSize: "14px",
                    color: theme === "light" ? "#666" : "#bbb"
                }}>
                    User ID: {user.id}
                </div>
            </div>
        </div>
    );
};

export default UserProfile;