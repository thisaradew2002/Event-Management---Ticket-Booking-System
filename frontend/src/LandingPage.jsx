import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar'; 

function LandingPage() {
    const [events, setEvents] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => { fetchEvents(); }, []);

    const fetchEvents = async () => {
        try {
            const response = await axios.get('/events');
            setEvents(response.data);
        } catch (err) { setError('Failed to load events.'); }
    };

    // සර්ච් එකට අනුව ෆිල්ටර් වීම
    const filteredEvents = events.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Recent (අලුත්ම) ඉවෙන්ට්ස් 4 විතරක් වෙන් කර ගැනීම
    const recentEvents = filteredEvents.slice(0, 4);

    return (
        <div style={{ fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif", minHeight: '100vh', backgroundColor: '#f8fafc', color: '#1e293b', margin: 0, padding: 0 }}>
            {/* Navbar Component */}
            <Navbar token={token} />

            {/* 1. 🌆 HERO SECTION WITH IMAGE & SEARCH BAR */}
            <div style={{ 
                position: 'relative',
                height: '450px',
                margin: '20px',
                borderRadius: '30px',
                overflow: 'hidden',
                backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.7)), url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80')", 
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '0 20px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
            }}>
                <h1 style={{ color: '#ffffff', fontSize: '2.8rem', fontWeight: '800', marginBottom: '15px', textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
                    Discover & Book Amazing Events
                </h1>
                <p style={{ color: '#cbd5e1', fontSize: '1.1rem', marginBottom: '30px', textAlign: 'center' }}>
                    Find the best concerts, sports, and tech events happening around you.
                </p>
                
                {/* Modern Glassmorphic Search Input */}
                <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    maxWidth: '550px',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    padding: '8px 15px',
                    borderRadius: '50px',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
                }}>
                    <span style={{ fontSize: '20px', marginRight: '10px' }}>🔍</span>
                    <input 
                        type="text" 
                        placeholder="Search for events, artists, venues..." 
                        value={searchQuery} 
                        onChange={(e) => setSearchQuery(e.target.value)} 
                        style={{ 
                            padding: '12px 10px', 
                            border: 'none', 
                            width: '100%', 
                            outline: 'none',
                            background: 'transparent',
                            color: '#ffffff',
                            fontSize: '16px',
                        }} 
                    />
                </div>
            </div>

            {/* 2. 🎵 RECENT LIVE EVENTS SECTION (Light Card Grid) */}
            <div style={{ padding: '40px 60px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>Live & Upcoming Events</h2>
                        <p style={{ color: '#64748b', marginTop: '5px', margin: 0 }}>Handpicked premium experiences just for you</p>
                    </div>

                    {filteredEvents.length > 0 && (
                        <button 
                            onClick={() => navigate('/all-events')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                backgroundColor: 'transparent',
                                color: '#3b82f6',
                                border: '2px solid #3b82f6',
                                padding: '10px 22px',
                                borderRadius: '30px',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                outline: 'none'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = '#3b82f6';
                                e.target.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = '#3b82f6';
                            }}
                        >
                            View All Events <span>➔</span>
                        </button>
                    )}
                </div>

                {error && <p style={{ color: '#ef4444', textAlign: 'center', marginBottom: '20px' }}>{error}</p>}

                {recentEvents.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '16px', padding: '40px' }}>No events found at the moment.</p>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                        {recentEvents.map((event) => (
                            <div 
                                key={event.id} 
                                style={{ 
                                    backgroundColor: '#ffffff', 
                                    borderRadius: '20px', 
                                    padding: '15px', 
                                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)', 
                                    cursor: 'pointer',
                                    transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                                    border: '1px solid #e2e8f0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between'
                                }}
                                onClick={() => navigate(token ? `/event/${event.id}` : '/login')}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.05)';
                                }}
                            >
                                <div>
                                    {/* Event Image Box */}
                                    <div style={{ height: '180px', backgroundColor: '#f1f5f9', borderRadius: '16px', marginBottom: '15px', overflow: 'hidden', position: 'relative' }}>
                                        {event.image_path ? (
                                            <img src={`http://127.0.0.1:8000/storage/${event.image_path}`} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#94a3b8', fontSize: '14px' }}>No Image Available</div>
                                        )}
                                        {/* Price Tag Overlay */}
                                        <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: 'rgba(15, 23, 42, 0.85)', color: '#4cdf6e', padding: '6px 12px', borderRadius: '30px', fontWeight: 'bold', fontSize: '14px', backdropFilter: 'blur(4px)' }}>
                                            Rs.{event.price}
                                        </div>
                                    </div>

                                    {/* Event Details */}
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#0f172a', margin: '0 0 10px 0', lineHeight: '1.4' }}>{event.title}</h3>
                                    <p style={{ color: '#64748b', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px', margin: '0 0 15px 0' }}>
                                        📍 <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{event.venue}</span>
                                    </p>
                                </div>

                                <button style={{ 
                                    width: '100%', 
                                    padding: '12px', 
                                    borderRadius: '12px', 
                                    border: 'none', 
                                    cursor: 'pointer', 
                                    backgroundColor: '#120f2d', 
                                    color: '#ffffff',
                                    fontWeight: 'bold',
                                    fontSize: '15px',
                                    transition: 'background-color 0.2s',
                                    marginTop: '10px'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#252152'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#120f2d'}
                                >
                                    Book Now
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                
                {filteredEvents.length > 4 && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                        <button 
                            onClick={() => navigate('/all-events')}
                            style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '15px', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
                        >
                        
                        </button>
                    </div>
                )}
            </div>

            {/* 3. 🎟️ REALISTIC TICKET PROMO SECTION (MODERN SPLIT DESIGN) */}
            <div style={{ padding: '0 60px', marginBottom: '60px' }}>
                <div style={{ 
                    height: '240px', 
                    borderRadius: '24px', 
                    backgroundColor: '#0a1e19', 
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 50px',
                    boxShadow: '0 15px 35px rgba(10, 30, 25, 0.2)',
                    overflow: 'hidden',
                    position: 'relative'
                }}>
                    {/* Left Content */}
                    <div style={{ zIndex: 2, maxWidth: '50%' }}>
                        <span style={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.15)', 
                            color: '#fff', 
                            padding: '5px 15px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: '600',
                            letterSpacing: '1px',
                            textTransform: 'uppercase'
                        }}>
                            Exclusive Offer
                        </span>
                        <h2 style={{ color: '#ffffff', fontSize: '24px', margin: '15px 0 8px 0', fontWeight: '700' }}>
                            Get Your E-Tickets Instantly!
                        </h2>
                        <p style={{ color: '#a3b8cc', fontSize: '14px', margin: 0 }}>
                            Skip the long queues. Secure your spots for your favorite events smoothly and safely.
                        </p>
                    </div>

                    {/* Right Content */}
                    <div style={{ 
                        width: '45%', 
                        height: '100%', 
                        backgroundImage: "url('/tickets.png')", 
                        backgroundSize: 'contain', 
                        backgroundPosition: '60% center', 
                        backgroundRepeat: 'no-repeat',
                        zIndex: 2,
                        transform: 'scale(1.8)',
                        transformOrigin: 'center'
                    }}></div>

                    {/* Banner Gradient Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'linear-gradient(45deg, rgba(0,0,0,0.4) 0%, transparent 100%)',
                        zIndex: 1
                    }}></div>
                </div>
            </div>
                             
            {/* 4. 🏢 MODERN FOOTER */}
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
                                src="logo.jpeg" 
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
                    paddingTop: '25px', 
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

export default LandingPage;