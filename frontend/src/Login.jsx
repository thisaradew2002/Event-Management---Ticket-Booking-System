import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './Navbar';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await axios.post('/login', {
                email: email,
                password: password
            });

            const token = response.data.token;
            const role = response.data.user.role; 

            localStorage.setItem('token', token);
            localStorage.setItem('role', role);

            setMessage('Login Successful!');

            if (role === 'Customer') {
                navigate('/'); 
            } else if (role === 'Organizer') {
                navigate('/organizer-dashboard');
            } else if (role === 'Admin') {
                navigate('/admin-dashboard');
            }

        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.message || 'Login Failed!');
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
                background: "#f8fafc",   // 🌌 මුළු පිටුවේම බැක්ග්‍රවුන්ඩ් එක Premium Deep Slate කළා
                fontFamily: "'Poppins', sans-serif",
                margin: 0,      
                padding: 0,
                overflowX: "hidden"   
            }}
        >
            {/* 🎯 Navbar */}
            <Navbar />

            {/* Main Content Area - Split Layout */}
            <div style={{ 
                flex: 1, 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center", 
                padding: "40px 20px" 
            }}>
                
                {/* 🎯 MAIN SPLIT WRAPPER */}
                <div style={{
                    display: "flex",
                    width: "100%",
                    maxWidth: "960px",
                    minHeight: "560px",
                    backgroundColor: "rgba(255, 255, 255, 0.98)", // ⚪ Clear White Clean Base එකක්
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)"
                }}>
                    
                    {/* 🖼️ LEFT SIDE: IMAGE CONTAINER */}
                    <div style={{
                        flex: 1,
                        backgroundImage:"url('login.jpeg')",
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "left center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        padding: "40px",
                        color: "#ffffff",
                        position: "relative"
                    }}>
                        {/* Mobile වලදී මේ වම් පැත්තේ ඉමේජ් එක අයින් වෙන්න CSS Media Query එකක් පස්සේ දාන්න පුළුවන් */}
                        <div style={{ position: "relative", zIndex: 2 }}>
                            <span style={{ 
                                background: "rgba(99, 102, 241, 0.2)", 
                                border: "1px solid rgba(165, 180, 252, 0.3)",
                                padding: "6px 16px", 
                                borderRadius: "50px", 
                                fontSize: "12px", 
                                fontWeight: "600",
                                letterSpacing: "1px",
                                textTransform: "uppercase",
                                color: "#c4c4e8"
                            }}>
                                DREAM EVENTS
                            </span>
                            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: "20px 0 10px 0", lineHeight: "1.2" }}>
                                Experience the Thrill Live.
                            </h1>
                            <p style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: "1.6", maxWidth: "340px", margin: 0 }}>
                                Book your seats instantly and unlock access to the biggest concerts, stage dramas, and sporting events around you.
                            </p>
                        </div>
                        {/* Overlay to blend with design */}
                        <div style={{
                            position: "absolute",
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: "linear-gradient(to bottom right, #00d2ff88, #120f2dcc)",
                            mixBlendMode: "multiply",
                            zIndex: 1
                        }}></div>
                    </div>

                    {/* 📝 RIGHT SIDE: CLEAN WHITE LOGIN FORM */}
                    <div style={{
                        flex: 1,
                        padding: "50px 40px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        backgroundColor: "#ffffff" // Pure Clear White
                    }}>
                        <div style={{ width: "100%", maxWidth: "360px", margin: "0 auto" }}>
                            <h2 style={{
                                fontSize: "28px",
                                fontWeight: "800",
                                color: "#0f172a", // Dark Charcoal text for maximum clarity
                                margin: "0 0 8px 0"
                            }}>
                                Welcome Back!
                            </h2>
                            <p style={{
                                color: "#64748b",
                                fontSize: "14px",
                                margin: "0 0 30px 0"
                            }}>
                                Sign in to continue to <strong style={{ color: "#6366f1" }}>Dream Events</strong>
                            </p>

                            {message && (
                                <p style={{ color: "#10b981", textAlign: "center", marginBottom: "15px", fontWeight: "600", backgroundColor: "#f0fdf4", padding: "10px", borderRadius: "8px" }}>
                                    {message}
                                </p>
                            )}

                            {error && (
                                <p style={{ color: "#ef4444", textAlign: "center", marginBottom: "15px", fontWeight: "600", backgroundColor: "#fef2f2", padding: "10px", borderRadius: "8px" }}>
                                    {error}
                                </p>
                            )}

                            <form onSubmit={handleLogin}>
                                {/* Email Field */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{
                                        display: "block",
                                        marginBottom: "8px",
                                        fontWeight: "600",
                                        color: "#334155",
                                        fontSize: "14px"
                                    }}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        placeholder="name@example.com"
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "#f8fafc", // ලස්සන Light Input gray එකක්
                                            border: "1px solid #e2e8f0",
                                            borderRadius: "12px",
                                            color: "#0f172a",
                                            outline: "none",
                                            boxSizing: "border-box",
                                            fontSize: "15px",
                                            transition: "all 0.2s"
                                        }}
                                    />
                                </div>

                                {/* Password Field */}
                                <div style={{ marginBottom: "25px" }}>
                                    <label style={{
                                        display: "block",
                                        marginBottom: "8px",
                                        fontWeight: "600",
                                        color: "#334155",
                                        fontSize: "14px"
                                    }}>
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        placeholder="••••••••"
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "#f8fafc",
                                            border: "1px solid #e2e8f0",
                                            borderRadius: "12px",
                                            color: "#0f172a",
                                            outline: "none",
                                            boxSizing: "border-box",
                                            fontSize: "15px"
                                        }}
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    style={{
                                        width: "100%",
                                        padding: "14px",
                                        background: "linear-gradient(135deg, #1e1b4b, #0f172a)", // ඔයාගේ ප්‍රධාන තීම් එකේ Dark Navy Blue/Slate Gradient එක බොත්තමට දුන්නා
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "12px",
                                        fontSize: "16px",
                                        fontWeight: "700",
                                        cursor: "pointer",
                                        boxShadow: "0 10px 15px -3px rgba(15, 23, 42, 0.2)",
                                        transition: "transform 0.2s, box-shadow 0.2s"
                                    }}
                                >
                                    Sign In
                                </button>
                            </form>

                            {/* Register Link */}
                            <p style={{
                                textAlign: "center",
                                marginTop: "30px",
                                color: "#64748b",
                                fontSize: "14px",
                                marginBottom: 0
                            }}>
                                Don't have an account?{" "}
                                <Link 
                                    to="/register" 
                                    style={{
                                        color: "#4f46e5", // Modern Indigo Link color
                                        fontWeight: "700",
                                        textDecoration: "none"
                                    }}
                                >
                                    Register
                                </Link>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;