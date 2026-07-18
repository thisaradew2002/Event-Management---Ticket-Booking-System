import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        
        axios.get('/my-bookings', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(response => {
            setBookings(response.data);
            setLoading(false);
        })
        .catch(err => {
            setError('Failed to fetch bookings. Please try again.');
            setLoading(false);
        });
    }, []);

    if (loading) return (
        <div style={{ 
            textAlign: 'center', 
            padding: '100px', 
            fontFamily: "'Poppins', sans-serif", 
            color: '#94a3b8',
            fontSize: '18px',
            backgroundColor: '#0f172a', 
            minHeight: '100vh'
        }}>
            ⚡ Loading your bookings...
        </div>
    );

    return (
        <div style={{ 
            fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif", 
            backgroundColor: '#f8fafc', // 🌌 මුළු පිටුවේම background එක සිරාම Dark Slate එකක් කළා
            minHeight: '100vh', 
            padding: '60px 20px',
            color: '#f8fafc'
        }}>
            <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
                
                {/* 🎯 HEADER SECTION */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <h2 style={{ color: '#0d0a0a', margin: 0, fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px' }}>
                            My Booked Tickets
                        </h2>
                        <p style={{ color: '#94a3b8', margin: '5px 0 0 0', fontSize: '14px', fontWeight: '500' }}>
                            View and manage all your successfully reserved seats.
                        </p>
                    </div>
                    <button 
                        onClick={() => navigate('/landing-page')} 
                        style={{ 
                            backgroundColor: '#1e293b', 
                            color: '#cbd5e1', 
                            border: '1px solid #334155', 
                            padding: '12px 28px', 
                            borderRadius: '50px', 
                            cursor: 'pointer', 
                            fontWeight: '700', 
                            fontSize: '14px',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#334155';
                            e.target.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#1e293b';
                            e.target.style.color = '#cbd5e1';
                        }}
                    >
                        Back to Dashboard
                    </button>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                    <p style={{ 
                        color: '#f87171', 
                        fontWeight: '600', 
                        textAlign: 'center', 
                        backgroundColor: '#7f1d1d/30', 
                        padding: '14px', 
                        borderRadius: '12px',
                        border: '1px solid #7f1d1d',
                        marginBottom: '25px'
                    }}>
                        ⚠️ {error}
                    </p>
                )}

                {/* 📭 CONDITIONAL RENDERING IF EMPTY */}
                {bookings.length === 0 ? (
                    <div style={{ 
                        backgroundColor: '#1e293b', 
                        padding: '60px 40px', 
                        borderRadius: '24px', 
                        textAlign: 'center', 
                        border: '1px solid #334155',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
                    }}>
                        <p style={{ fontSize: '18px', color: '#94a3b8', marginBottom: '25px', fontWeight: '500' }}>
                            You haven't booked any tickets yet. 😮
                        </p>
                        <button 
                            onClick={() => navigate('/all-events')} 
                            style={{ 
                                backgroundColor: '#00d2ff', 
                                color: '#120f2d', 
                                border: 'none', 
                                padding: '14px 35px', 
                                borderRadius: '50px', 
                                fontWeight: '800', 
                                cursor: 'pointer', 
                                fontSize: '15px',
                                boxShadow: '0 4px 14px rgba(0, 210, 255, 0.3)'
                            }}
                        >
                            Book a Ticket Now
                        </button>
                    </div>
                ) : (
                    
                    /* 📊 PREMIUM DARK TABLE CONTAINER */
                    <div style={{ 
                        backgroundColor: '#1e293b', 
                        borderRadius: '24px', 
                        border: '1px solid #334155',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
                        overflow: 'hidden' 
                    }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ 
                                    backgroundColor: '#0f172a', // Table Header එක තවත් තද Dark කළා
                                    color: '#94a3b8',
                                    fontSize: '13px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    borderBottom: '2px solid #334155'
                                }}>
                                    <th style={{ padding: '20px 24px', fontWeight: '700' }}>Event Name</th>
                                    <th style={{ padding: '20px 24px', fontWeight: '700' }}>Venue</th>
                                    <th style={{ padding: '20px 24px', fontWeight: '700', textAlign: 'center' }}>Seat No</th>
                                    <th style={{ padding: '20px 24px', fontWeight: '700' }}>Ticket Code</th>
                                    <th style={{ padding: '20px 24px', fontWeight: '700', textAlign: 'center' }}>Status</th>
                                    <th style={{ padding: '20px 24px', fontWeight: '700', textAlign: 'center' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((booking) => (
                                    <tr 
                                        key={booking.id} 
                                        style={{ 
                                            borderBottom: '1px solid #334155',
                                            transition: 'background-color 0.2s ease'
                                        }}
                                        // Row Hover effect (inline css නිසා JS වලින් handle කරන්න වෙනවා, නැතත් අවුලක් නෑ)
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#24324d'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                    >
                                        {/* Event Title */}
                                        <td style={{ padding: '20px 24px', fontWeight: '700', color: '#ffffff', fontSize: '15px' }}>
                                            {booking.event?.title}
                                        </td>
                                        
                                        {/* Venue */}
                                        <td style={{ padding: '20px 24px', color: '#94a3b8', fontSize: '14px', fontWeight: '500' }}>
                                            📍 {booking.event?.venue}
                                        </td>
                                        
                                        {/* Seat Badge */}
                                        <td style={{ padding: '20px 24px', textAlign: 'center' }}>
                                            <span style={{ 
                                                backgroundColor: '#0f172a', 
                                                color: '#e2e8f0',
                                                border: '1px solid #475569',
                                                padding: '6px 14px', 
                                                borderRadius: '8px', 
                                                fontWeight: '800',
                                                fontSize: '13px',
                                                display: 'inline-block',
                                                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)'
                                            }}>
                                                {booking.seat?.seat_number}
                                            </span>
                                        </td>
                                        
                                        {/* Ticket Code */}
                                        <td style={{ 
                                            padding: '20px 24px', 
                                            fontFamily: "'Courier New', Courier, monospace", 
                                            color: '#cbd5e1', 
                                            fontWeight: '700',
                                            fontSize: '15px',
                                            letterSpacing: '0.5px'
                                        }}>
                                            {booking.confirmation_code}
                                        </td>
                                        
                                        {/* Paid Status Badge */}
                                        <td style={{ padding: '20px 24px', textAlign: 'center' }}>
                                            <span style={{ 
                                                backgroundColor: booking.status === 'Paid' ? 'rgba(22, 163, 74, 0.15)' : 'rgba(217, 119, 6, 0.15)', 
                                                color: booking.status === 'Paid' ? '#4ade80' : '#fbbf24', 
                                                border: booking.status === 'Paid' ? '1px solid rgba(22, 163, 74, 0.3)' : '1px solid rgba(217, 119, 6, 0.3)',
                                                padding: '6px 14px', 
                                                borderRadius: '50px', 
                                                fontSize: '12px',
                                                fontWeight: '700',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        
                                        {/* Action Button (Neon Glow Cyber Cyan) */}
                                        <td style={{ padding: '20px 24px', textAlign: 'center' }}>
                                            <button 
                                                onClick={() => navigate(`/view-ticket/${booking.id}`)}
                                                style={{ 
                                                    backgroundColor: '#00d2ff', 
                                                    color: '#120f2d', 
                                                    border: 'none', 
                                                    padding: '9px 18px', 
                                                    borderRadius: '10px', 
                                                    fontWeight: '800', 
                                                    cursor: 'pointer',
                                                    fontSize: '13px',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: '0 4px 12px rgba(0, 210, 255, 0.2)'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.backgroundColor = '#00b8e6';
                                                    e.target.style.boxShadow = '0 4px 18px rgba(0, 210, 255, 0.4)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.backgroundColor = '#00d2ff';
                                                    e.target.style.boxShadow = '0 4px 12px rgba(0, 210, 255, 0.2)';
                                                }}
                                            >
                                                View Ticket 🔎
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>
        </div>
    );
}

export default MyBookings;