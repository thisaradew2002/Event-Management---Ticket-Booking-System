import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar({ token }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const sidebarLinkStyle = { 
        background: 'none', 
        border: 'none', 
        color: '#e2e8f0', 
        fontSize: '16px', 
        textAlign: 'left', 
        padding: '14px 16px', 
        cursor: 'pointer', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        width: '100%',
        borderRadius: '10px',
        transition: 'all 0.2s ease',
        fontWeight: '500',
        boxSizing: 'border-box'
    };

    return (
        <>
            {/* 1. TOP NAVBAR (Premium Dark Background) */}
            <div style={{ 
                backgroundColor: '#090909', 
                padding: '10px 40px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)', 
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                position: 'sticky',
                top: 0,
                zIndex: 99
            }}>
                {/* 🍔 Hamburger Button */}
                <button 
                    onClick={() => setIsSidebarOpen(true)} 
                    style={{ 
                        background: 'none', 
                        border: 'none', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '5px',
                        padding: '5px'
                    }}
                >
                    <div style={{ width: '26px', height: '2.5px', backgroundColor: '#3b82f6', borderRadius: '2px' }}></div>
                    <div style={{ width: '20px', height: '2.5px', backgroundColor: '#ffffff', borderRadius: '2px' }}></div>
                    <div style={{ width: '26px', height: '2.5px', backgroundColor: '#f59e0b', borderRadius: '2px' }}></div>
                </button>

                {/* 🎯 FIXED LOGO AREA (NO MIX-BLEND-MODE) */}
                <div 
                    onClick={() => navigate('/')} 
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        cursor: 'pointer',
                        height: '55px', // මඳක් උස වැඩි කළා ලෝගෝ එක පැහැදිලිව පෙනෙන්න
                        width: '160px', 
                        overflow: 'hidden', // වටපිටාවේ ඇති අනවශ්‍ය කළු කොටස් Navbar එකෙන් පිටතට යාම වළක්වයි
                        position: 'relative'
                    }}
                >
                    <img 
                      src="logo.jpeg" // හෝ ඔයා පාවිච්චි කරන image path එක
                       alt="Dream Events Logo" 
                       style={{ 
                            height: '150%',        // 💡 උස පොඩ්ඩක් වැඩි කරනවා (කළු බෝඩර් එක කැපිලා යන්න)
                             width: 'auto', 
                             objectFit: 'contain',
                              transform: 'scale(4.3)', // 💡 රූපය ඇතුලේ තියෙන Dream Events අකුරු ටික විතරක් ලොකු කරලා මැදට ගන්නවා
                                display: 'block',
                                mixBlendMode: 'screen'
    }} 
/>
                </div>

                {/* 🔐 RIGHT BUTTON (SIGN IN / EXPLORE) */}
                <div>
                    {token ? (
                        <button 
                            onClick={() => navigate('/all-events')} 
                            style={{ 
                                background: 'linear-gradient(135deg, #10b981, #059669)', 
                                color: 'white', 
                                border: 'none', 
                                padding: '9px 22px', 
                                borderRadius: '12px', 
                                fontSize: '14px',
                                fontWeight: '600', 
                                cursor: 'pointer',
                                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)'
                            }}
                        > 
                            View All Events 
                        </button>
                    ) : (
                        <button 
                            onClick={() => navigate('/login')} 
                            style={{ 
                                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
                                color: '#ffffff', 
                                border: 'none', 
                                padding: '9px 22px', 
                                borderRadius: '12px', 
                                fontSize: '14px',
                                fontWeight: '600', 
                                cursor: 'pointer',
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            Sign In / Register
                        </button>
                    )}
                </div>
            </div>

            {/* 🚪 SIDEBAR MENU */}
            <div style={{ 
                position: 'fixed', 
                top: 0, 
                left: isSidebarOpen ? 0 : '-300px', 
                width: '280px', 
                height: '100vh', 
                backgroundColor: '#000000',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                zIndex: 1000, 
                padding: '24px', 
                display: 'flex', 
                flexDirection: 'column', 
                boxShadow: '10px 0 30px rgba(6, 2, 2, 0.5)',
                boxSizing: 'border-box'
            }}>
                  {/* 🎯 SIDEBAR HEADER */}
<div style={{ 
    display: 'flex', 
    justifyContent: 'space-between', // 💡 ලෝගෝ එක වමටත්, Close බටන් එක දකුණටත් තල්ලු කරයි
    alignItems: 'center', 
    marginBottom: '35px',
    width: '100%'
}}>
    {/* 🖼️ LOGO AREA */}
    <div style={{ 
        height: '55px', 
        width: '160px', 
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start', 
        cursor: 'pointer',// 💡 වම් පැත්තටම කරලා තියන්න
        position: 'relative'
    }}>
        <img 
            src="logo.jpeg" // හෝ ඔයාගේ image path එක
            alt="Dream Events" 
            style={{ 
                height: '150%', // 💡 කළු Borders කැපෙන්න උස සහ scale එක tune කළා
                width: 'auto', 
                objectFit: 'contain',
                transform: 'scale(2.9)', 
                transformOrigin: 'left center',
                display: 'block' ,
                mixBlendMode: 'screen'// 💡 Scale වෙද්දී වම් පැත්තේ ඉඳන් ලොකු වෙන්න
            }} 
        />
    </div>
    
    {/* ❌ CLOSE BUTTON */}
    <button 
        onClick={() => setIsSidebarOpen(false)} 
        style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: 'none',
            color: '#ef4444', 
            fontSize: '20px',
            cursor: 'pointer',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: '0.2s'
        }}
    >
        &times;
    </button>
</div>
                  

                {/* LINKS LIST */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                        { text: ' Home', path: '/' },
                        { text: ' My Bookings', path: token ? '/my-bookings' : '/login' },
                        { text: ' Explore Events', path: '/all-events' },
                        { text: ' About Dream Events', path: '/about' },
                        { text: ' Contact Us', path: '/contact' }
                    ].map((link, index) => (
                        <button 
                            key={index}
                            onClick={() => { navigate(link.path); setIsSidebarOpen(false); }} 
                            style={sidebarLinkStyle}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.color = '#3b82f6';
                                e.currentTarget.style.transform = 'translateX(4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = '#e2e8f0';
                                e.currentTarget.style.transform = 'translateX(0)';
                            }}
                        >
                            {link.text}
                        </button>
                    ))}
                </div>
                
                {/* FOOTER ACTION BUTTON */}
                <div style={{ marginTop: 'auto' }}>
                    {!token ? (
                        <button 
                            onClick={() => { navigate('/login'); setIsSidebarOpen(false); }} 
                            style={{ ...sidebarLinkStyle, backgroundColor: '#3b82f6', color: 'white', justifyContent: 'center', padding: '12px' }}
                        >
                            🔑 Login / Register
                        </button>
                    ) : (
                        <button 
                            onClick={() => { localStorage.clear(); navigate('/'); window.location.reload(); }} 
                            style={{ ...sidebarLinkStyle, backgroundColor: '#ef4444', color: 'white', justifyContent: 'center', padding: '12px' }}
                        >
                            🚪 Logout
                        </button>
                    )}
                </div>
            </div>

            {/* Overlay */}
            {isSidebarOpen && (
                <div onClick={() => setIsSidebarOpen(false)} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)', zIndex: 999 }}></div>
            )}
        </>
    );
}

export default Navbar;