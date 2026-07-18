import React, { useState } from 'react';
import Navbar from './Navbar';

function Contact() {
    // 💡 Form එකේ දත්ත State එකක් විදිහට තියාගන්නවා
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [loading, setLoading] = useState(false);

    // 🎯 බටන් එක ක්ලික් කරද්දී Backend එකට Data යවන Function එක
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Request එක යන වෙලාවට Button එක disable කරන්න
        
        try {
            // 🌐 Laravel API එකට POST Request එකක් යවනවා
            // (ඔයා Laravel Run කරන URL එක 127.0.0.1:8000 නෙමෙයි නම් ඒක මෙතනට දාන්න)
            const response = await fetch('http://127.0.0.1:8000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                alert('Success: ' + data.message); // "Message saved successfully!"
                setFormData({ name: '', email: '', message: '' }); // Form එක හිස් කරනවා
            } else {
                // Validation Errors ආවොත් ඒවා පෙන්නන්න
                if (data.errors) {
                    const errorMessages = Object.values(data.errors).flat().join('\n');
                    alert('Validation Error:\n' + errorMessages);
                } else {
                    alert('Something went wrong. Please try again.');
                }
            }
        } catch (error) {
            console.error('API Error:', error);
            alert('Could not connect to the backend server. Make sure Laravel is running!');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        backgroundColor: '#ffffff',
        color: '#0f172a',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'all 0.2s ease',
        boxSizing: 'border-box',
        marginBottom: '20px'
    };

    return (
        <div style={{ 
            backgroundColor: '#f8fafc', 
            minHeight: '100vh', 
            color: '#0f172a',
            fontFamily: "'Poppins', 'Segoe UI', sans-serif",
            margin: 0,
            padding: 0
        }}>
            <Navbar token={localStorage.getItem('token')} />

            {/* 🌌 DARK HERO BANNER */}
            <div style={{
                background: 'linear-gradient(135deg, #070a13 0%, #0f172a 100%)',
                padding: '80px 24px',
                textAlign: 'center',
                position: 'relative',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
            }}>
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

                <h1 style={{ fontSize: '3rem', fontWeight: '800', color: '#ffffff', zIndex: 1, position: 'relative' }}>Get in Touch</h1>
                <p style={{ color: '#94a3b8', fontSize: '1.15rem', maxWidth: '600px', margin: 'auto', zIndex: 1, position: 'relative' }}>
                    Have questions about an event or need assistance with your booking? We are here to help you 24/7.
                </p>
            </div>

            {/* 🏢 LIGHT CONTENT AREA */}
            <div style={{ 
                padding: '60px 24px', 
                maxWidth: '1100px', 
                margin: 'auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '40px',
                alignItems: 'start'
            }}>
                
                {/* COLUMN 1: CONTACT INFO */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a' }}>Contact Information</h2>
                    <p style={{ color: '#475569', lineHeight: '1.6' }}>
                        Reach out to us via any of the channels below. Our support team typically responds within a few hours.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '28px', background: 'rgba(59, 130, 246, 0.1)', padding: '12px', borderRadius: '12px', color: '#2563eb' }}>📧</div>
                            <div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: '#94a3b8' }}>EMAIL US</h4>
                                <a href="mailto:info@dreamevents.com" style={{ fontWeight: '600', color: '#0f172a', textDecoration: 'none' }}>info@dreamevents.com</a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '28px', background: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '12px', color: '#10b981' }}>📞</div>
                            <div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: '#94a3b8' }}>CALL US</h4>
                                <p style={{ margin: 0, fontWeight: '600', color: '#0f172a' }}>+94 77 123 4567</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '28px', background: 'rgba(217, 119, 6, 0.1)', padding: '12px', borderRadius: '12px', color: '#d97706' }}>📍</div>
                            <div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: '#94a3b8' }}>OUR LOCATION</h4>
                                <p style={{ margin: 0, fontWeight: '600', color: '#0f172a' }}>Colombo, Sri Lanka</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* COLUMN 2: CONTACT FORM */}
                <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px', color: '#0f172a' }}>Send us a Message</h3>
                    <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '25px' }}>Fill out the form below and we'll get in touch shortly.</p>

                    <form onSubmit={handleSubmit}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '6px' }}>Full Name</label>
                        <input 
                            type="text" 
                            placeholder="John Doe" 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={inputStyle} 
                        />

                        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '6px' }}>Email Address</label>
                        <input 
                            type="email" 
                            placeholder="john@example.com" 
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            style={inputStyle} 
                        />

                        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '6px' }}>Message</label>
                        <textarea 
                            rows="4" 
                            placeholder="How can we help you?" 
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            style={{ ...inputStyle, resize: 'none', fontFamily: 'inherit' }} 
                        />

                        <button 
                            type="submit" 
                            disabled={loading} // Request එක යන වෙලාවට double submit වීම වළක්වයි
                            style={{ 
                                width: '100%',
                                background: loading ? '#94a3b8' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', 
                                color: '#ffffff', 
                                border: 'none', 
                                padding: '14px', 
                                borderRadius: '12px', 
                                fontSize: '0.95rem',
                                fontWeight: '600', 
                                cursor: loading ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}

export default Contact;