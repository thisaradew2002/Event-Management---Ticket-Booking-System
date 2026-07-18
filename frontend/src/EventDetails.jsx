import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function EventDetails() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/events/${id}`)
            .then(res => setEvent(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleBookingProtection = () => {
        if (!token) {
            alert('Please sign in to your account to reserve seats and book tickets!');
            navigate('/login');
        } else {
            navigate(`/select-seat/${event.id}`);
        }
    };

    if (!event) return (
        <div style={{ 
            textAlign: 'center', 
            padding: '100px', 
            fontFamily: "'Poppins', sans-serif", 
            color: '#64748b',
            fontSize: '18px',
            backgroundColor: '#f8fafc',
            minHeight: '100vh'
        }}>
            ✨ Loading Event Experiences...
        </div>
    );

    const imageUrl = event.image_path 
        ? `http://127.0.0.1:8000/storage/${event.image_path}` 
        : 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=cover';

    return (
        <div style={{ 
            fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif", 
            backgroundColor: '#f8fafc', 
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* 1. 🧭 NAVBAR */}
            <Navbar token={token} />

            {/* 2. 🎬 PREMIUM CINEMATIC HERO BANNER */}
            <div style={{
                position: 'relative',
                width: '100%',
                height: '290px',
                backgroundColor: '#0f172a',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                boxSizing: 'border-box'
            }}>
                {/* Background Ambient Blur Image */}
                <div style={{
                    position: 'absolute',
                    top: '-20px', left: '-20px', right: '-20px', bottom: '-20px',
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(10px) brightness(0.25)',
                    transform: 'scale(1.1)',
                    zIndex: 1
                }}></div>

                {/* Dark Vignette Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to right, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.2) 50%, rgba(15, 23, 42, 0.8) 100%), linear-gradient(to bottom, transparent 30%, #f8fafc 100%)',
                    zIndex: 2
                }}></div>

                {/* Banner Content Container */}
                <div style={{ 
                    zIndex: 3, 
                    position: 'relative', 
                    width: '100%', 
                    maxWidth: '1200px', 
                    margin: '0 auto', 
                    padding: '0 40px', 
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '40px'
                }}>
                    {/* Ultra-Sharp Poster Card */}
                    <div style={{
                        width: '180px',
                        height: '240px',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                        border: '3px solid rgba(255, 255, 255, 0.15)',
                        flexShrink: 0,
                        backgroundColor: '#1e293b'
                    }}>
                        <img 
                            src={imageUrl} 
                            alt={event.title} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />
                    </div>

                    {/* Text Details */}
                    <div>
                        <span style={{ 
                            backgroundColor: '#38bdf8', 
                            color: '#0f172a', 
                            padding: '6px 16px', 
                            borderRadius: '50px', 
                            fontSize: '11px', 
                            fontWeight: '800',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            {event.category}
                        </span>
                        <h1 style={{ 
                            color: '#ffffff', 
                            fontSize: '2.8rem', 
                            fontWeight: '800', 
                            margin: '15px 0 10px 0',
                            textShadow: '0 4px 10px rgba(0,0,0,0.5)',
                            letterSpacing: '-1px',
                            lineHeight: '1.2'
                        }}>
                            {event.title}
                        </h1>
                        <p style={{ color: '#94a3b8', fontSize: '16px', margin: 0, display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                            <span>📍</span> {event.venue}
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. 📄 MAIN CONTENT SECTION */}
            <div style={{ 
                maxWidth: '1200px', 
                width: '100%', 
                margin: '40px auto 80px auto', 
                padding: '0 40px',
                boxSizing: 'border-box',
                zIndex: 4,
                position: 'relative',
                flex: 1
            }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '2fr 1fr', 
                    gap: '40px'
                }}>
                    
                    {/* වම් පැත්ත: Description Card */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        <div style={{ 
                            backgroundColor: '#ffffff', 
                            padding: '40px', 
                            borderRadius: '24px', 
                            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
                            border: '1px solid #e2e8f0'
                        }}>
                            <h3 style={{ color: '#0f172a', fontSize: '1.3rem', fontWeight: '700', marginTop: 0, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span>📝</span> About The Event
                            </h3>
                            <p style={{ color: '#475569', fontSize: '15px', lineHeight: '1.8', margin: 0, whiteSpace: 'pre-line' }}>
                                {event.description || "No description provided for this event. Get ready for an amazing live experience!"}
                            </p>
                        </div>
                    </div>

                    {/* දකුණු පැත්ත: Sticky Ticket Card */}
                    <div style={{ 
                        backgroundColor: '#0f172a', 
                        color: '#ffffff',
                        padding: '35px', 
                        borderRadius: '24px', 
                        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: 'fit-content',
                        position: 'sticky',
                        top: '40px'
                    }}>
                        <div>
                            <h4 style={{ margin: '0 0 25px 0', fontSize: '0.95rem', fontWeight: '600', color: '#94a3b8', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                Event Logistics
                            </h4>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                    <span style={{ fontSize: '18px', marginTop: '2px' }}>📍</span>
                                    <div>
                                        <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', letterSpacing: '0.5px' }}>VENUE</div>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', marginTop: '2px' }}>{event.venue}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                    <span style={{ fontSize: '18px', marginTop: '2px' }}>📅</span>
                                    <div>
                                        <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', letterSpacing: '0.5px' }}>DATE & TIME</div>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', marginTop: '2px' }}>
                                            {new Date(event.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                    <span style={{ fontSize: '18px', marginTop: '2px' }}>🪑</span>
                                    <div>
                                        <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', letterSpacing: '0.5px' }}>TOTAL SEATS</div>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', marginTop: '2px' }}>{event.total_seats || 'N/A'} Seats Available</div>
                                    </div>
                                </div>
                            </div>

                            {/* Divider Line */}
                            <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', margin: '30px 0 20px 0' }}></div>
                            
                            {/* Price Section */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ color: '#94a3b8', fontSize: '14px' }}>Ticket Price</span>
                                <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#4cdf6e' }}>Rs. {event.price}</span>
                            </div>
                        </div>

                        {/* Booking Button */}
                        <button 
                            onClick={handleBookingProtection}
                            style={{ 
                                width: '100%', 
                                backgroundColor: '#4cdf6e', 
                                color: '#0f172a', 
                                border: 'none', 
                                padding: '16px', 
                                borderRadius: '14px', 
                                fontSize: '16px', 
                                fontWeight: '700', 
                                cursor: 'pointer', 
                                transition: 'all 0.3s ease', 
                                marginTop: '25px',
                                boxShadow: '0 8px 20px rgba(76, 223, 110, 0.2)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#3cd05e';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 12px 25px rgba(76, 223, 110, 0.35)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#4cdf6e';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(76, 223, 110, 0.2)';
                            }}
                        >
                            <span>🎟️</span> Select & Book Seats
                        </button>
                    </div>

                </div>
            </div>

            {/* 4. 🏢 MODERN PREMIUM FOOTER */}
            <footer style={{ 
                backgroundColor: '#0b0f19', 
                color: '#ffffff', 
                padding: '60px 40px 30px 40px', 
                borderTopLeftRadius: '30px', 
                borderTopRightRadius: '30px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                fontFamily: "'Poppins', 'Segoe UI', sans-serif"
            }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '40px', 
                    marginBottom: '40px',
                    maxWidth: '1200px',
                    margin: '0 auto 40px auto'
                }}>
                    
                    {/* Logo & About Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ height: '45px', width: '140px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                            <img 
                                src="/logo.jpeg" 
                                alt="Dream Events Logo" 
                                style={{ 
                                    height: '140%', 
                                    width: 'auto', 
                                    objectFit: 'contain',
                                    transform: 'scale(3.0)',
                                    transformOrigin: 'left center',
                                    mixBlendMode: 'screen' 
                                }} 
                            />
                        </div>
                        <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.6', margin: 0, paddingRight: '20px' }}>
                            At Dream Events, we make booking and managing live events simpler, safer, and faster. Explore verified events and reserve your perfect spot instantly.
                        </p>
                    </div>

                    {/* Quick Navigation */}
                    <div>
                        <h4 style={{ 
                            fontSize: '15px', 
                            fontWeight: '700', 
                            textTransform: 'uppercase', 
                            letterSpacing: '1px', 
                            marginBottom: '22px', 
                            color: '#f8fafc' 
                        }}>
                            Quick Links
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                { text: 'Home', path: '/' },
                                { text: 'Explore Events', path: '/all-events' },
                                { text: 'My Bookings', path: token ? '/my-bookings' : '/login' },
                                { text: 'About Us', path: '/about' },
                                { text: 'Contact Us', path: '/contact' }
                            ].map((link, i) => (
                                <li key={i}>
                                    <a 
                                        href={link.path} 
                                        style={{ 
                                            color: '#94a3b8', 
                                            textDecoration: 'none', 
                                            fontSize: '14px',
                                            transition: 'color 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#3b82f6'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                                    >
                                        {link.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div>
                        <h4 style={{ 
                            fontSize: '15px', 
                            fontWeight: '700', 
                            textTransform: 'uppercase', 
                            letterSpacing: '1px', 
                            marginBottom: '22px', 
                            color: '#f8fafc' 
                        }}>
                            Contact Us
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: '#94a3b8', fontSize: '14px' }}>
                            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>📞</span> +94 77 123 4567
                            </p>
                            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>✉️</span> info@dreamevents.com
                            </p>
                            <p style={{ margin: 0, display: 'flex', alignItems: 'start', gap: '10px', lineHeight: '1.5' }}>
                                <span>📍</span> Colombo, Sri Lanka
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Copyright */}
                <div style={{ 
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
                    padding: '25px', 
                    textAlign: 'center', 
                    color: '#64748b', 
                    fontSize: '13px' 
                }}>
                    &copy; {new Date().getFullYear()} Dream Events Management System. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
}

export default EventDetails;