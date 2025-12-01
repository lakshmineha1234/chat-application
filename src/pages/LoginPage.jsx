import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState("role"); // "role" | "form"
    const [role, setRole] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep("form");
    };

    const handleBack = () => {
        if (step === "form") setStep("role");
        else navigate("/");
    };

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password || !role) {
            alert("Please fill all fields!");
            return;
        }

        // ✅ Normalize role for storage
        const normalizedRole =
            role === "IT Professional" ? "it-professional" : role.toLowerCase();

        localStorage.setItem("role", normalizedRole);
        alert(`Login successful as ${normalizedRole}`);

        // ✅ Redirect depending on role
        if (normalizedRole === "admin") {
            navigate("/admin");
        } else if (normalizedRole === "student") {
            navigate("/student");
        } else if (normalizedRole === "it-professional") {
            navigate("/it");
        } else {
            navigate("/");
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                {/* Step 1: Role Selection */}
                {step === "role" && (
                    <>
                        <h2 style={styles.title}>Select your role to Login</h2>
                        <div style={styles.roleButtons}>
                            {["Student", "Admin", "IT Professional"].map((r) => (
                                <button
                                    key={r}
                                    style={{
                                        ...styles.roleButton,
                                        backgroundColor:
                                            role === r ? "#FFBB98" : "#FBE0C3",
                                        color: role === r ? "#000" : "#333",
                                    }}
                                    onClick={() => handleRoleSelect(r)}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                        <button onClick={handleBack} style={styles.backButton}>
                            ⬅ Back
                        </button>
                    </>
                )}

                {/* Step 2: Login Form */}
                {step === "form" && (
                    <form onSubmit={handleLogin} style={styles.form}>
                        <h2 style={styles.title}>Login as {role}</h2>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            required
                        />
                        <button type="submit" style={styles.authButton}>
                            Login
                        </button>
                        <button
                            type="button"
                            onClick={handleBack}
                            style={styles.backButton}
                        >
                            ⬅ Back
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
    },
    card: {
        backgroundColor: "white",
        padding: "2rem 3rem",
        borderRadius: "20px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
        textAlign: "center",
        width: "350px",
    },
    title: {
        fontSize: "1.6rem",
        color: "#333",
        marginBottom: "1rem",
    },
    roleButtons: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    },
    roleButton: {
        border: "none",
        borderRadius: "8px",
        padding: "0.8rem",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    },
    input: {
        padding: "0.7rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "1rem",
    },
    authButton: {
        backgroundColor: "#FFBB98",
        color: "#000",
        border: "none",
        borderRadius: "8px",
        padding: "0.8rem",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
    },
    backButton: {
        marginTop: "0.8rem",
        backgroundColor: "transparent",
        color: "#333",
        border: "2px solid #FFBB98",
        borderRadius: "8px",
        padding: "0.6rem",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
    },
};

export default LoginPage;
