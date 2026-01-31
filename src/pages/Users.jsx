import { useEffect, useState } from "react";
import { fetchUsers } from "../api/userApi";
import UserCard from "../Components/UserCard";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log("🔄 Loading users...");

            const data = await fetchUsers();
            console.log("📦 Data received:", data);

            if (data && data.length > 0) {
                setUsers(data);
                localStorage.setItem("users", JSON.stringify(data));
                console.log("✅ Users set in state:", data.length);
            } else {
                setError("No users received from API");
            }
        } catch (err) {
            console.error("❌ Error:", err);
            setError("Failed to load users. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        console.log("🎬 Users component mounted");

        // Check localStorage first
        const storedUsers = localStorage.getItem("users");
        console.log("💾 Stored users:", storedUsers ? "Exists" : "Not found");

        if (storedUsers) {
            try {
                const parsedUsers = JSON.parse(storedUsers);
                console.log("📊 Parsed users count:", parsedUsers.length);
                setUsers(parsedUsers);
                setLoading(false);
            } catch (e) {
                console.error("Error parsing stored users:", e);
                loadUsers();
            }
        } else {
            loadUsers();
        }
    }, []);

    const handleRefresh = () => {
        console.log("🔄 Refreshing users...");
        localStorage.removeItem("users");
        loadUsers();
    };

    console.log("📊 Current state - Loading:", loading, "Users count:", users.length);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Users Directory</h2>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "30px",
                padding: "15px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px"
            }}>
                <div>
                    <h3 style={{ margin: 0 }}>Total Users: {users.length}</h3>
                    <p style={{ margin: "5px 0 0 0", color: "#666" }}>
                        Click "View Profile" for more details
                    </p>
                </div>
                <button
                    onClick={handleRefresh}
                    disabled={loading}
                    style={{
                        padding: "10px 25px",
                        backgroundColor: loading ? "#ccc" : "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: loading ? "not-allowed" : "pointer",
                        fontSize: "16px",
                        fontWeight: "bold"
                    }}
                >
                    {loading ? "Loading..." : "🔄 Refresh Users"}
                </button>
            </div>

            {loading ? (
                <div style={{
                    textAlign: "center",
                    padding: "50px",
                    fontSize: "18px",
                    color: "#666"
                }}>
                    <div style={{ marginBottom: "20px" }}>⏳</div>
                    Loading users from API...
                </div>
            ) : error ? (
                <div style={{
                    textAlign: "center",
                    padding: "40px",
                    backgroundColor: "#ffe6e6",
                    borderRadius: "8px",
                    margin: "20px 0"
                }}>
                    <div style={{ fontSize: "24px", marginBottom: "10px" }}>⚠️</div>
                    <h3 style={{ color: "#d32f2f" }}>{error}</h3>
                    <button
                        onClick={loadUsers}
                        style={{
                            marginTop: "20px",
                            padding: "10px 25px",
                            backgroundColor: "#d32f2f",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Try Again
                    </button>
                </div>
            ) : users.length === 0 ? (
                <div style={{
                    textAlign: "center",
                    padding: "50px",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "8px"
                }}>
                    <div style={{ fontSize: "36px", marginBottom: "20px" }}>📭</div>
                    <h3>No Users Found</h3>
                    <p>Try refreshing the users list.</p>
                    <button
                        onClick={handleRefresh}
                        style={{
                            marginTop: "20px",
                            padding: "10px 25px",
                            backgroundColor: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Refresh
                    </button>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: "20px",
                    marginTop: "20px"
                }}>
                    {users.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))}
                </div>
            )}

            {/* Debug Panel */}
            <div style={{
                marginTop: "40px",
                padding: "15px",
                backgroundColor: "#e8f4fd",
                borderRadius: "8px",
                border: "1px solid #b3d7ff"
            }}>
                <h4 style={{ marginTop: 0, color: "#0056b3" }}>Debug Information</h4>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "10px",
                    fontSize: "14px"
                }}>
                    <div><strong>Status:</strong> {loading ? "Loading" : "Ready"}</div>
                    <div><strong>Users Count:</strong> {users.length}</div>
                    <div><strong>Has Error:</strong> {error ? "Yes" : "No"}</div>
                    <div><strong>LocalStorage:</strong> {localStorage.getItem("users") ? "Has Data" : "Empty"}</div>
                </div>
                <button
                    onClick={() => {
                        console.log("=== DEBUG INFO ===");
                        console.log("Users State:", users);
                        console.log("First User:", users[0]);
                        console.log("LocalStorage:", localStorage.getItem("users"));
                        console.log("Loading:", loading);
                        console.log("Error:", error);
                    }}
                    style={{
                        marginTop: "15px",
                        padding: "8px 15px",
                        backgroundColor: "#0056b3",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px"
                    }}
                >
                    Log Debug Info to Console
                </button>
            </div>
        </div>
    );
};

export default Users;