import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CustomerDashboard() {
    const [events, setEvents] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // 🍔 Hamburger Menu (Sidebar) එක Open/Close කරන්න State එකක්
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [hoveredButtonId, setHoveredButtonId] = useState(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await axios.get('/events', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEvents(response.data);
        } catch (err) {
            setError('Failed to load events. Please check your backend connection.');
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const filteredEvents = events.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#ffffff', color: '#000000', position: 'relative', overflowX: 'hidden' }}>
            
            {/* 1. TOP NAVBAR (MODERN & UNIQUE) */}
            <div style={{ backgroundColor: '#120f2d', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                
                {/* 🍔 Hamburger Button (ඉරි කෑලි 3 බටන් එක) */}
                <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                    style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'white', 
                        fontSize: '28px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '5px',
                        padding: '5px',
                        zIndex: 1001 
                    }}
                >
                    <div style={{ width: '30px', height: '3px', backgroundColor: '#00d2ff', borderRadius: '2px', transition: '0.3s', transform: isSidebarOpen ? 'rotate(45deg) translate(6px, 5px)' : 'none' }}></div>
                    <div style={{ width: '30px', height: '3px', backgroundColor: 'white', borderRadius: '2px', transition: '0.3s', opacity: isSidebarOpen ? 0 : 1 }}></div>
                    <div style={{ width: '30px', height: '3px', backgroundColor: '#c300ff', borderRadius: '2px', transition: '0.3s', transform: isSidebarOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></div>
                </button>

                {/* Logo */}
                <div style={{ color: '#00d2ff', fontSize: '26px', fontWeight: 'bold', fontStyle: 'italic', letterSpacing: '1px' }}>
                    Event<span style={{ color: '#c300ff' }}>X</span>
                </div>

                {/* Quick Profile/Status Indicator (දැන් Navbar එක බර නැහැ, Clear) */}
                <div style={{ color: '#white', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '10px', height: '10px', backgroundColor: '#4cdf6e', borderRadius: '50%', display: 'inline-block' }}></span>
                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>Customer Mode</span>
                </div>
            </div>

            {/* 🚪 SLIDE-OUT SIDEBAR MENU */}
            <div style={{ 
                position: 'fixed', 
                top: 0, 
                left: isSidebarOpen ? 0 : '-300px', 
                width: '280px', 
                height: '100vh', 
                backgroundColor: '#120f2d', 
                boxShadow: '4px 0 15px rgba(0,0,0,0.3)', 
                transition: '0.3s ease', 
                zIndex: 1000, 
                padding: '80px 20px 20px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
            }}>
                <button onClick={() => { navigate('/customer-dashboard'); setIsSidebarOpen(false); }} style={sidebarLinkStyle}>🏠 Dashboard Home</button>
                
                {/* 🎟️ මෙන්න අපි Navbar එකෙන් අයින් කරලා ලස්සනට Sidebar එකට දාපු My Bookings බටන් එක */}
                <button onClick={() => { navigate('/my-bookings'); setIsSidebarOpen(false); }} style={{ ...sidebarLinkStyle, borderLeft: '4px solid #00d2ff', backgroundColor: '#1d1947' }}>🎟️ My Bookings</button>
                
                <button onClick={() => { navigate('/all-events'); setIsSidebarOpen(false); }} style={sidebarLinkStyle}>🎵 Explore Events</button>
                <button style={sidebarLinkStyle}>ℹ️ About EventX</button>
                <button style={sidebarLinkStyle}>📞 Contact Us</button>
                
                <button 
                    onClick={handleLogout} 
                    style={{ ...sidebarLinkStyle, marginTop: 'auto', backgroundColor: '#ff6b6b', color: 'white', textAlign: 'center', justifyContent: 'center' }}
                >
                    🚪 Logout
                </button>
            </div>

            {/* 🖤 Sidebar එක ඇරුණාම පිටුපස Screen එක Dark වෙන්න දාපු Overlay එක */}
            {isSidebarOpen && (
                <div 
                    onClick={() => setIsSidebarOpen(false)} 
                    style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 999 }}
                ></div>
            )}

            {/* 2. HERO GRADIENT BANNER */}
            <div style={{ 
                background: 'linear-gradient(135px, #4d66f7 0%, #ca3bf7 50%, #ff3b93 100%)', 
                margin: '20px', 
                borderRadius: '24px', 
                padding: '60px 20px', 
                textAlign: 'center', 
                color: 'white' 
            }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '15px' }}>Discover & Book Amazing Events</h1>
                <p style={{ fontSize: '16px', opacity: 0.9, marginBottom: '40px' }}>Your one-stop platform for finding and booking tickets to the best events in your city</p>
                
                {/* Search Bar Section */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', maxWidth: '700px', margin: '0 auto' }}>
                    <input 
                        type="text" 
                        placeholder="Search events" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ flex: 1, padding: '15px 25px', borderRadius: '30px', border: 'none', fontSize: '16px', backgroundColor: 'rgba(255, 255, 255, 0.4)', color: 'white', outline: 'none' }}
                    />
                    <button style={{ backgroundColor: '#ffffff', color: '#120f2d', border: 'none', padding: '0 35px', borderRadius: '30px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
                        Search
                    </button>
                </div>
            </div>

            {/* 3. EVENTS SECTION */}
            <div style={{ padding: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>Events</h2>
                    <button 
                        onClick={() => navigate('/all-events')}
                        style={{ backgroundColor: '#4d3df7', color: 'white', border: 'none', padding: '10px 25px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                        View All →
                    </button>
                </div>

                {error && <p style={{ color: 'red', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }}>{error}</p>}

                {/* 4. EVENTS GRID */}
                {filteredEvents.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '12px', border: '1px dashed #ccc' }}>
                        <p style={{ color: '#666', fontSize: '16px' }}>No events available at the moment.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '25px' }}>
                        {filteredEvents.map((event) => (
                            <div 
                                key={event.id} 
                                onClick={() => navigate(`/event/${event.id}`)}
                                style={{ 
                                    backgroundColor: '#181635', 
                                    borderRadius: '16px', 
                                    padding: '20px', 
                                    color: 'white', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <div style={{ 
                                    width: '100%', 
                                    height: '160px', 
                                    backgroundColor: '#26244a', 
                                    borderRadius: '12px', 
                                    marginBottom: '15px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    overflow: 'hidden'
                                }}>
                                    {event.image_path ? (
                                        <img 
                                            src={`http://127.0.0.1:8000/storage/${event.image_path}`} 
                                            alt={event.title} 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                        />
                                    ) : (
                                        <span style={{ fontSize: '40px' }}>🎸</span>
                                    )}
                                </div>

                                <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 10px 0', textAlign: 'center', color: '#00d2ff' }}>{event.title}</h3>
                                <p style={{ fontSize: '14px', color: '#ccc', margin: '0 0 8px 0', textAlign: 'center' }}>📍 {event.venue}</p>
                                <p style={{ fontSize: '14px', color: '#ccc', margin: '0 0 15px 0', textAlign: 'center' }}>📅 {new Date(event.date).toLocaleDateString()}</p>
                                
                                <p style={{ fontSize: '18px', color: '#4cdf6e', margin: '0 auto 15px auto', fontWeight: 'bold' }}>Rs.{event.price}.00</p>
                                
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation(); 
                                        navigate(`/event/${event.id}`);
                                    }}
                                    onMouseEnter={() => setHoveredButtonId(event.id)}
                                    onMouseLeave={() => setHoveredButtonId(null)}
                                    style={{ 
                                        width: '100%', 
                                        padding: '12px', 
                                        borderRadius: '8px', 
                                        border: 'none', 
                                        fontWeight: 'bold', 
                                        cursor: 'pointer',
                                        transition: '0.3s ease',
                                        backgroundColor: hoveredButtonId === event.id ? '#4d3df7' : '#ffffff', 
                                        color: hoveredButtonId === event.id ? '#ffffff' : '#181635',
                                        marginTop: 'auto'
                                    }}
                                >
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// 💅 Sidebar ඇතුළේ තියෙන Links (Buttons) වලට Style එක
const sidebarLinkStyle = {
    backgroundColor: 'transparent',
    color: 'white',
    border: 'none',
    padding: '12px 15px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    textAlign: 'left',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: '0.2s',
    outline: 'none'
};

export default CustomerDashboard;