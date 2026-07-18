import React from 'react';
import Navbar from './Navbar';

function About() {
    return (
        <div style={{ 
            backgroundColor: '#f8fafc', // 💡 මුළු සයිට් එකේම තියෙන ප්‍රධාන Light Background එක
            minHeight: '100vh', 
            color: '#0f172a',
            fontFamily: "'Poppins', 'Segoe UI', sans-serif",
            margin: 0,
            padding: 0
        }}>
            {/* Top Navigation */}
            <Navbar token={localStorage.getItem('token')} />

            {/* 🌌 1. DARK HERO BANNER (Home එකේ බැනර් එකට 100% ක්ම මැච් වෙන්න හැදුවේ) */}
            <div style={{
                background: 'linear-gradient(135deg, #070a13 0%, #0f172a 100%)',
                padding: '80px 24px',
                textAlign: 'center',
                position: 'relative',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
            }}>
                {/* Background Glow */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '300px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
                    zIndex: 0
                }}></div>

                <h1 style={{ 
                    fontSize: '3rem', 
                    fontWeight: '800', 
                    letterSpacing: '-0.5px',
                    marginBottom: '16px',
                    color: '#ffffff',
                    zIndex: 1,
                    position: 'relative'
                }}>
                    Crafting Unforgettable Experiences
                </h1>
                <p style={{ 
                    color: '#94a3b8', 
                    fontSize: '1.15rem', 
                    maxWidth: '640px', 
                    margin: 'auto',
                    lineHeight: '1.6',
                    fontWeight: '400',
                    zIndex: 1,
                    position: 'relative'
                }}>
                    Welcome to <span style={{ color: '#3b82f6', fontWeight: '600' }}>Dream Events</span>, your ultimate gateway to discovering, booking, and managing premium live experiences effortlessly.
                </p>
            </div>

            {/* 🏢 2. LIGHT CONTENT AREA (සයිට් එකේ පල්ලෙහා කොටසට ගැලපෙන්න) */}
            <div style={{ 
                padding: '60px 24px', 
                maxWidth: '1100px', 
                margin: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '60px'
            }}>
                
                {/* TWO COLUMN CARDS */}
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '30px'
                }}>
                    {/* Card 1: Our Mission */}
                    <div style={{ 
                        background: '#ffffff', 
                        border: '1px solid #e2e8f0', 
                        padding: '40px', 
                        borderRadius: '24px',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
                    }}>
                        <div style={{ fontSize: '32px', marginBottom: '15px' }}>🚀</div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '15px', color: '#0f172a' }}>
                            Our Mission
                        </h2>
                        <p style={{ color: '#475569', lineHeight: '1.7', fontSize: '0.98rem' }}>
                            To revolutionize how people experience events by offering a seamless, secure, and lightning-fast digital ticketing ecosystem. We bridge the gap between event organizers and passionate audiences.
                        </p>
                    </div>

                    {/* Card 2: Why Choose Us */}
                    <div style={{ 
                        background: '#ffffff', 
                        border: '1px solid #e2e8f0', 
                        padding: '40px', 
                        borderRadius: '24px',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
                    }}>
                        <div style={{ fontSize: '32px', marginBottom: '15px' }}>🛡️</div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '15px', color: '#0f172a' }}>
                            Why Choose Us
                        </h2>
                        <p style={{ color: '#475569', lineHeight: '1.7', fontSize: '0.98rem' }}>
                            We provide smart seat reservations, automated instant notifications, and secure QR-based entry verification. Your convenience and transactional safety are the foundation of our services.
                        </p>
                    </div>
                </div>

                {/* STATS SECTION */}
                <div style={{ 
                    borderTop: '1px solid #e2e8f0', 
                    paddingTop: '50px',
                    textAlign: 'center' 
                }}>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', letterSpacing: '2px', fontWeight: '600', marginBottom: '30px' }}>
                        BUILT FOR POWER & SIMPLICITY
                    </p>
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        gap: '60px', 
                        flexWrap: 'wrap' 
                    }}>
                        <div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#2563eb', margin: '0' }}>100%</h3>
                            <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '5px' }}>Secure Payments</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#10b981', margin: '0' }}>Instant</h3>
                            <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '5px' }}>QR Ticket Generation</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#d97706', margin: '0' }}>24/7</h3>
                            <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '5px' }}>Reliable Access</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default About;