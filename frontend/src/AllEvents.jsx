import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function AllEvents() {
    const [events, setEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/events')
            .then(res => setEvents(res.data))
            .catch(err => console.error(err));
    }, []);

    const filteredEvents = events.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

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

            {/* 2. 🔍 HEADER & SEARCH SECTION */}
            <div style={{ 
                padding: '40px 40px 20px 40px', 
                maxWidth: '1200px', 
                width: '100%', 
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
            }}>
                <h2 style={{ 
                    color: '#0f172a', 
                    fontSize: '2rem', 
                    fontWeight: '800', 
                    marginBottom: '10px',
                    letterSpacing: '-0.5px'
                }}>
                     Explore All Events
                </h2>
                <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '25px' }}>
                    Find and book the most happening experiences around the island.
                </p>

                {/* 🎯 SEARCH BAR */}
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    width: '100%', 
                    maxWidth: '550px', 
                    backgroundColor: '#ffffff', 
                    padding: '4px 18px', 
                    borderRadius: '50px', 
                    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.06)',
                    border: '1px solid #e2e8f0'
                }}>
                    <span style={{ fontSize: '16px', marginRight: '10px', color: '#94a3b8' }}>🔍</span>
                    <input 
                        type="text" 
                        placeholder="Search by event title, venue, or category..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ 
                            padding: '10px 0', 
                            border: 'none', 
                            width: '100%', 
                            outline: 'none', 
                            backgroundColor: 'transparent', 
                            color: '#0f172a', 
                            fontSize: '14px' 
                        }} 
                    />
                </div>
            </div>

            {/* 3. 🎸 EVENTS GRID SECTION */}
            <div style={{ 
                padding: '0 40px 60px 40px', 
                maxWidth: '1200px', 
                width: '100%', 
                margin: '0 auto',
                flex: 1 
            }}>
                {filteredEvents.length > 0 ? (
                    <div style={{ 
                        display: 'grid', 
                        /* 🛠️ minmax එක 250px වලට අඩු කළා, එතකොට Cards ප්‍රමාණය පොඩි වී පේළියට වැඩිපුර හැදෙනවා */
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
                        gap: '25px' 
                    }}>
                        {filteredEvents.map(event => (
                            <div 
                                key={event.id} 
                                onClick={() => navigate(`/event/${event.id}`)}
                                style={{ 
                                    backgroundColor: '#0f172a', 
                                    color: 'white', 
                                    borderRadius: '18px', /* 🛠️ BorderRadius ටිකක් අඩු කළා සයිස් එකට ගැලපෙන්න */
                                    overflow: 'hidden', 
                                    cursor: 'pointer', 
                                    boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)', 
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-6px)';
                                    e.currentTarget.style.boxShadow = '0 15px 30px rgba(15, 23, 42, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(15, 23, 42, 0.08)';
                                }}
                            >
                                {/* Event Image Wrapper */}
                                <div style={{ 
                                    height: '170px', /* 🛠️ උස 200px සිට 170px දක්වා අඩු කළා */
                                    backgroundColor: 'rgba(0, 0, 0, 0.2)', /* 🛠️ Image එක පිටුපස Dark ඡායාවක් දුන්නා */
                                    display: 'flex', 
                                    justifyContent: 'center', 
                                    alignItems: 'center',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    {event.image_path ? (
                                        <img 
                                            src={`http://127.0.0.1:8000/storage/${event.image_path}`} 
                                            alt={event.title} 
                                            style={{ 
                                                width: '100%', 
                                                height: '100%', 
                                                /* 🛠️ 'cover' වෙනුවට 'contain' දැමීමෙන් රූපය කැපෙන්නේ නැතිව සම්පූර්ණයෙන්ම ලස්සනට පෙනේ */
                                                objectFit: 'contain',
                                                backgroundColor: '#050b14' 
                                            }} 
                                        />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '35px' }}>🎸</span>
                                            <span style={{ fontSize: '10px', color: '#64748b', letterSpacing: '1px' }}>NO IMAGE AVAILABLE</span>
                                        </div>
                                    )
                                }
                                    
                                    {/* Category Badge */}
                                    <span style={{ 
                                        position: 'absolute',
                                        top: '12px',
                                        left: '12px',
                                        backgroundColor: 'rgba(15, 23, 42, 0.6)', /* 🛠️ පැහැදිලිව පෙනෙන්න Dark කළා */
                                        backdropFilter: 'blur(6px)',
                                        color: '#ffffff', 
                                        padding: '4px 10px', 
                                        borderRadius: '50px', 
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        border: '1px solid rgba(255,255,255,0.1)'
                                    }}>
                                        {event.category}
                                    </span>
                                </div>
                                
                                {/* Event Details */}
                                <div style={{ padding: '18px' }}> {/* 🛠️ Padding 25px සිට 18px දක්වා අඩු කළා */}
                                    <h3 style={{ 
                                        margin: '0 0 8px 0', 
                                        fontSize: '1.05rem', /* 🛠️ Title font size එක පොඩ්ඩක් අඩු කළා */
                                        fontWeight: '700', 
                                        color: '#ffffff', 
                                        lineHeight: '1.3',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2, /* 🛠️ දිග වැඩි මාතෘකා පේළි 2කට සීමා කර '...' දමයි */
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                        height: '2.6em' // Title උස සමානව තබා ගැනීමට
                                    }}>
                                        {event.title}
                                    </h3>
                                    
                                    <p style={{ margin: '6px 0', fontSize: '13px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '12px' }}>📍</span> {event.venue}
                                    </p>
                                    
                                    <p style={{ margin: '6px 0', fontSize: '13px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '12px' }}>📅</span> {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                    
                                    {/* Divider Line */}
                                    <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', margin: '15px 0 12px 0' }}></div>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '12px', color: '#38bdf8', fontWeight: '500' }}>Price</span>
                                        <span style={{ fontWeight: '800', color: '#4cdf6e', fontSize: '1.05rem' }}>Rs. {event.price}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
                        <span style={{ fontSize: '50px' }}>🔍</span>
                        <h3 style={{ marginTop: '15px', color: '#0f172a' }}>No Events Found</h3>
                        <p>Try searching for a different keyword or category.</p>
                    </div>
                )}
            </div>

            {/* 4. 🏢 MODERN FOOTER */}
            <footer style={{ 
                backgroundColor: '#0b0f19', 
                color: '#ffffff', 
                padding: '40px 40px 20px 40px', 
                borderTopLeftRadius: '24px', 
                borderTopRightRadius: '24px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                fontFamily: "'Poppins', 'Segoe UI', sans-serif"
            }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
                    gap: '30px', 
                    marginBottom: '30px',
                    maxWidth: '1200px',
                    margin: '0 auto 30px auto'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ height: '35px', width: '120px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                            <img 
                                src="logo.jpeg" 
                                alt="Dream Events Logo" 
                                style={{ 
                                    height: '140%', 
                                    width: 'auto', 
                                    objectFit: 'contain',
                                    transform: 'scale(2.5)',
                                    transformOrigin: 'left center',
                                    mixBlendMode: 'screen' 
                                }} 
                            />
                        </div>
                        <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                            At Dream Events, we make booking and managing live events simpler, safer, and faster.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px', color: '#f8fafc' }}>
                            Quick Links
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                                        style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '13px', transition: 'color 0.2s ease' }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#3b82f6'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                                    >
                                        {link.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px', color: '#f8fafc' }}>
                            Contact Us
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: '#94a3b8', fontSize: '13px' }}>
                            <p style={{ margin: 0 }}>📞 +94 77 123 4567</p>
                            <p style={{ margin: 0 }}>✉️ info@dreamevents.com</p>
                            <p style={{ margin: 0 }}>📍 Colombo, Sri Lanka</p>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '12px' }}>
                    &copy; {new Date().getFullYear()} Dream Events Management System. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
}

export default AllEvents;