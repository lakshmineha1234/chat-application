import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState("role"); // "role" | "form"
    const [role, setRole] = useState("");
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep("form");
    };

    const handleBack = () => {
        if (step === "form") setStep("role");
        else navigate("/");
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        const { fullName, email, password, confirmPassword } = formData;
        if (!fullName || !email || !password || !confirmPassword || !role) {
            alert("Please fill all fields!");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        localStorage.setItem("role", role);
        alert(`Registration successful as ${role}`);
        navigate("/");
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                {/* Step 1: Role Selection */}
                {step === "role" && (
                    <>
                        <h2 style={styles.title}>Select your role to Register</h2>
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

                {/* Step 2: Register Form */}
                {step === "form" && (
                    <form onSubmit={handleRegister} style={styles.form}>
                        <h2 style={styles.title}>Register as {role}</h2>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <button type="submit" style={styles.authButton}>
                            Register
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

export default RegisterPage;
