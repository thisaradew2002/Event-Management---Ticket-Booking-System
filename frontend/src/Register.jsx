import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

// 🎯 ඔයාගේ ඉමේජ් එක src/assets වල තියෙනවා නම් මෙතනින් import කරගන්න
// import loginImg from '../assets/login.jpeg';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role] = useState('Customer'); 
    
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await axios.post('/register', {
                name,
                email,
                password,
                role
            });
            setMessage(response.data.message || 'Registration Successful!');
            setTimeout(() => { navigate('/'); }, 2000);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.errors) {
                const firstError = Object.values(err.response.data.errors)[0][0];
                setError(firstError);
            } else if (err.response && err.response.data) {
                setError(err.response.data.message || 'Registration Failed!');
            } else {
                setError('Something went wrong. Please try again.');
            }
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                background: "#f8fafc",   
                fontFamily: "Arial, sans-serif",
                margin: 0,      
                padding: 0,
                overflowX: "hidden" 
            }}
        >
            {/* 🎯 Navbar එක ඉහළින්ම */}
            <Navbar />

            {/* 🎯 ප්‍රධාන Container එක: මැදට කර Split Screen එකක් සෑදීම */}
            <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "40px 20px" }}>
                
                {/* 🔲 SPLIT WRAPPER CARD */}
                <div style={{
                    display: "flex",
                    width: "100%",
                    maxWidth: "1000px", // දෙපැත්තම ලස්සනට පේන්න පළල වැඩි කළා
                    minHeight: "580px",
                    background: "#ffffff",
                    borderRadius: "24px",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                    overflow: "hidden"
                }}>
                    
                    {/* 🖼️ LEFT SIDE: IMAGE CONTAINER */}
                    <div style={{
                        flex: 1,
                        backgroundImage: "url('login.jpeg')", // 💡 public එකේ තියෙනවා නම් මෙහෙම, src එකේ නම් url(${loginImg})
                        backgroundSize: "cover",       // 🔄 මුළු කොටසම වැහෙන සේ ලොකු කරයි
                        backgroundPosition: "left center", // 🎯 පින්තූරයේ වැදගත් කොටස (වම් පැත්ත) කපන්නේ නැත
                        backgroundRepeat: "no-repeat",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        padding: "40px",
                        color: "#ffffff",
                        position: "relative",
                        // Mobile Screen වලදී Image එක Hide කිරීමට (Optional CSS Media query නැති නිසා flex එකෙන් පාලනය වේ)
                    }}>
                        {/* 🌌 Dark Cover Overlay (පින්තූරය උඩින් යන ලස්සන Gradient එක) */}
                        <div style={{
                            position: "absolute",
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: "linear-gradient(to bottom right, #00d2ff88, #120f2dcc)",
                            mixBlendMode: "multiply",
                            zIndex: 1
                        }}></div>

                        {/* ✍️ TEXT CONTENT (Image එක උඩින් පෙනෙන Text) */}
                        <div style={{ position: "relative", zIndex: 2 }}>
                            <span style={{ 
                                background: "rgba(245, 158, 11, 0.2)", // Register Button එකේ Orange थीम එකට ගැලපෙන්න හැදුවා
                                border: "1px solid rgba(245, 158, 11, 0.4)",
                                padding: "6px 16px", 
                                borderRadius: "50px", 
                                fontSize: "12px", 
                                fontWeight: "600",
                                letterSpacing: "1px",
                                textTransform: "uppercase",
                                color: "#f59e0b"
                            }}>
                                Join Dream Events Today
                            </span>
                            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: "20px 0 10px 0", lineHeight: "1.2" }}>
                                Start Your Next Adventure.
                            </h1>
                            <p style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: "1.6", maxWidth: "340px", margin: 0 }}>
                                Join Dream Events today to discover upcoming events, book front-row seats, and secure your digital tickets instantly
                            </p>
                        </div>
                    </div>

                    {/* 🔐 RIGHT SIDE: REGISTER FORM */}
                    <div style={{
                        flex: 1,
                        padding: "45px 50px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        background: "#ffffff"
                    }}>
                        <h2 style={{ color: "#1e293b", fontWeight: "bold", fontSize: "28px", margin: "0 0 8px 0" }}>
                            Create Account
                        </h2>
                        <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 30px 0" }}>
                            Register to continue to Dream Events
                        </p>

                        {message && <p style={{ color: "#10b981", textAlign: "center", marginBottom: "15px", fontWeight: "500" }}>{message}</p>}
                        {error && <p style={{ color: "#ef4444", textAlign: "center", marginBottom: "15px", fontWeight: "500" }}>{error}</p>}

                        <form onSubmit={handleRegister}>
                            <div style={{ marginBottom: "18px" }}>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#334155", fontSize: "14px" }}>
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    placeholder="Enter your full name"
                                    style={{
                                        width: "100%", padding: "12px", background: "#f8fafc",
                                        border: "1px solid #cbd5e1", borderRadius: "8px",
                                        color: "#0f172a", outline: "none", boxSizing: "border-box", fontSize: "15px"
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: "18px" }}>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#334155", fontSize: "14px" }}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="Enter your email"
                                    style={{
                                        width: "100%", padding: "12px", background: "#f8fafc",
                                        border: "1px solid #cbd5e1", borderRadius: "8px",
                                        color: "#0f172a", outline: "none", boxSizing: "border-box", fontSize: "15px"
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: "25px" }}>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#334155", fontSize: "14px" }}>
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="Enter your password"
                                    style={{
                                        width: "100%", padding: "12px", background: "#f8fafc",
                                        border: "1px solid #cbd5e1", borderRadius: "8px",
                                        color: "#0f172a", outline: "none", boxSizing: "border-box", fontSize: "15px"
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                style={{
                                    width: "100%", padding: "12px",
                                    background: "linear-gradient(135deg, #f59e0b, #d97706)", 
                                    color: "#fff", border: "none", borderRadius: "8px",
                                    fontSize: "16px", fontWeight: "bold", cursor: "pointer",
                                    boxShadow: "0 4px 12px rgba(245, 158, 11, 0.2)",
                                    transition: "0.2s ease"
                                }}
                            >
                                Register
                            </button>
                        </form>

                        <p style={{ textAlign: "center", marginTop: "25px", color: "#64748b", fontSize: "14px" }}>
                            Already have an account?{" "}
                            <Link to="/login" style={{ color: "#3b82f6", fontWeight: "bold", textDecoration: "none" }}>
                                Login
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Register;