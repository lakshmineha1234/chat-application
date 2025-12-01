import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

function ContactPage() {
    const navigate = useNavigate();
    const [contacts, setContacts] = useState([]);
    const [role, setRole] = useState("");
    const [newContact, setNewContact] = useState({
        name: "",
        email: "",
        phone: "",
    });
    const [showAddForm, setShowAddForm] = useState(false);

    // ✅ Load user role & demo contact data
    useEffect(() => {
        const savedRole = localStorage.getItem("role") || "student";
        setRole(savedRole);

        // Dummy contact data
        setContacts([
            {
                id: 1,
                name: "John Doe",
                email: "john@example.com",
                phone: "1234567890",
            },
            {
                id: 2,
                name: "Jane Smith",
                email: "jane@example.com",
                phone: "0987654321",
            },
            {
                id: 3,
                name: "Alex Ray",
                email: "alex@techconnect.com",
                phone: "9876543210",
            },
        ]);
    }, []);

    // ✅ Admin-only functions
    const handleDelete = (id) => {
        if (role !== "admin") {
            alert("Only admins can delete contacts!");
            return;
        }
        setContacts(contacts.filter((c) => c.id !== id));
    };

    const handleEdit = (id) => {
        if (role !== "admin") {
            alert("Only admins can edit contacts!");
            return;
        }

        const contact = contacts.find((c) => c.id === id);
        const name = prompt("Edit Name", contact.name);
        const email = prompt("Edit Email", contact.email);
        const phone = prompt("Edit Phone", contact.phone);

        if (name && email && phone) {
            setContacts(
                contacts.map((c) => (c.id === id ? { ...c, name, email, phone } : c))
            );
        }
    };

    const handleAddContact = () => {
        if (role !== "admin") {
            alert("Only admins can add contacts!");
            return;
        }
        if (!newContact.name || !newContact.email || !newContact.phone) return;

        const id = Date.now();
        setContacts([...contacts, { id, ...newContact }]);
        setNewContact({ name: "", email: "", phone: "" });
        setShowAddForm(false);
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Contact Page</h1>
                    <button style={styles.backBtn} onClick={() => navigate("/")}>
                        ← Back
                    </button>
                </div>

                {/* ✅ Admin Add Form */}
                {role === "admin" && (
                    <div style={styles.addContainer}>
                        {showAddForm ? (
                            <div style={styles.addForm}>
                                <input
                                    style={styles.input}
                                    type="text"
                                    placeholder="Name"
                                    value={newContact.name}
                                    onChange={(e) =>
                                        setNewContact({ ...newContact, name: e.target.value })
                                    }
                                />
                                <input
                                    style={styles.input}
                                    type="email"
                                    placeholder="Email"
                                    value={newContact.email}
                                    onChange={(e) =>
                                        setNewContact({ ...newContact, email: e.target.value })
                                    }
                                />
                                <input
                                    style={styles.input}
                                    type="text"
                                    placeholder="Phone"
                                    value={newContact.phone}
                                    onChange={(e) =>
                                        setNewContact({ ...newContact, phone: e.target.value })
                                    }
                                />
                                <button style={styles.iconBtn} onClick={handleAddContact}>
                                    <FaPlus />
                                </button>
                                <button
                                    style={{ ...styles.iconBtn, background: "#FF6B6B" }}
                                    onClick={() => setShowAddForm(false)}
                                >
                                    ✕
                                </button>
                            </div>
                        ) : (
                            <button
                                style={styles.addIconBtn}
                                onClick={() => setShowAddForm(true)}
                            >
                                <FaPlus />
                            </button>
                        )}
                    </div>
                )}

                {/* ✅ Contact Cards */}
                <div style={styles.cardsContainer}>
                    {contacts.map((contact) => (
                        <div key={contact.id} style={styles.contactCard}>
                            <h3 style={styles.contactName}>{contact.name}</h3>
                            <p style={styles.contactDetail}>{contact.email}</p>
                            <p style={styles.contactDetail}>{contact.phone}</p>

                            {/* Show Edit/Delete only for Admin */}
                            {role === "admin" && (
                                <div style={styles.adminActions}>
                                    <button
                                        style={styles.iconOnlyBtn}
                                        onClick={() => handleEdit(contact.id)}
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        style={{ ...styles.iconOnlyBtn, color: "#FF6B6B" }}
                                        onClick={() => handleDelete(contact.id)}
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// 🎨 Styling
const styles = {
    pageContainer: {
        width: "100vw",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FBE0C3, #FFBB98)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "2rem",
    },
    card: {
        width: "80%",
        maxWidth: "900px",
        background: "rgba(255, 255, 255, 0.85)",
        padding: "2rem",
        borderRadius: "15px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        color: "#333",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "1.5rem",
    },
    title: { color: "#E85A4F", fontWeight: "700" },
    backBtn: {
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "none",
        background: "#E85A4F",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s ease",
    },
    addContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "1.5rem",
    },
    addForm: {
        display: "flex",
        gap: "0.5rem",
        flexWrap: "wrap",
        justifyContent: "center",
    },
    input: {
        padding: "0.5rem",
        borderRadius: "6px",
        border: "1px solid #ccc",
        outline: "none",
        background: "#fff",
        color: "#333",
    },
    iconBtn: {
        background: "#E85A4F",
        border: "none",
        borderRadius: "6px",
        padding: "0.5rem",
        cursor: "pointer",
        fontSize: "1rem",
        color: "#fff",
    },
    addIconBtn: {
        background: "#E85A4F",
        border: "none",
        borderRadius: "50%",
        padding: "0.7rem",
        cursor: "pointer",
        fontSize: "1.2rem",
        color: "#fff",
        transition: "transform 0.2s ease",
    },
    cardsContainer: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "1rem",
    },
    contactCard: {
        background: "#FFEFE2",
        border: "1px solid #FFBB98",
        borderRadius: "10px",
        padding: "1rem",
        width: "calc(50% - 1rem)",
        boxSizing: "border-box",
        transition: "transform 0.3s ease, background 0.3s ease",
    },
    contactName: { fontSize: "1.1rem", color: "#E85A4F", marginBottom: "0.3rem" },
    contactDetail: { fontSize: "0.95rem", color: "#555" },
    adminActions: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "0.6rem",
        marginTop: "0.5rem",
    },
    iconOnlyBtn: {
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "1.1rem",
        color: "#E85A4F",
        transition: "0.3s ease",
    },
};

export default ContactPage;
