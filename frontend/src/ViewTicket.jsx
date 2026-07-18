import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function ViewTicket() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        
        axios.get(`/booking/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(response => {
            setBooking(response.data);
            setLoading(false);
        })
        .catch(err => {
            setError('Failed to load ticket details.');
            setLoading(false);
        });
    }, [id]);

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
            ⚡ Generating your ticket...
        </div>
    );
    
    if (error) return (
        <div style={{ 
            color: '#f87171', 
            textAlign: 'center', 
            padding: '50px', 
            fontWeight: 'bold',
            backgroundColor: '#0f172a',
            minHeight: '100vh' 
        }}>
            ⚠️ {error}
        </div>
    );

    return (
        <div style={{ 
            fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif", 
            backgroundColor: '#f8fafc', // 🌌 පිටුපස මුළු බැක්ග්‍රවුන්ඩ් එකම තද කළු/Slate කළා
            minHeight: '100vh', 
            padding: '40px 20px', 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'center', 
            alignItems: 'center',
            color: '#f8fafc'
        }}>
            
            {/* 🎟️ PREMIUM DIGITAL TICKET CARD CONTAINER */}
            <div style={{ 
                backgroundColor: '#1e293b', // ටිකට් එකේ ප්‍රධාන බොඩිය (Dark Navy)
                maxWidth: '480px', 
                width: '100%', 
                borderRadius: '24px', 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.1)', // Subtle neon purple glow
                overflow: 'hidden', 
                position: 'relative',
                border: '1px solid #334155'
            }}>
                
                {/* TICKET HEADER (Neon Cyan Header Accent) */}
                <div style={{ 
                    background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)', 
                    padding: '30px 25px', 
                    textAlign: 'center',
                    borderBottom: '1px solid #334155',
                    position: 'relative'
                }}>
                    <span style={{ 
                        backgroundColor: 'rgba(0, 212, 255, 0.1)', 
                        color: '#00d2ff', 
                        padding: '4px 14px', 
                        borderRadius: '50px', 
                        fontSize: '11px', 
                        fontWeight: '800',
                        letterSpacing: '2px',
                        textTransform: 'uppercase'
                    }}>
                        Electronic Pass
                    </span>
                    <h3 style={{ margin: '12px 0 4px 0', fontSize: '20px', fontWeight: '800', color: '#ffffff', letterSpacing: '1px' }}>
                        EVENTX TICKETING
                    </h3>
                    <p style={{ margin: 0, color: '#94a3b8', fontFamily: 'monospace', fontSize: '14px', fontWeight: '700' }}>
                        CODE: <span style={{ color: '#00d2ff' }}>{booking?.confirmation_code}</span>
                    </p>
                </div>

                {/* TICKET BODY */}
                <div style={{ padding: '30px 30px 20px 30px', textAlign: 'center' }}>
                    <h2 style={{ color: '#ffffff', margin: '0 0 15px 0', fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' }}>
                        {booking?.event?.title}
                    </h2>
                    
                    {/* Event Info Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', marginBottom: '25px' }}>
                        <p style={{ color: '#cbd5e1', margin: 0, fontSize: '14px', fontWeight: '500' }}>
                            📍 <strong style={{ color: '#94a3b8' }}>Venue:</strong> {booking?.event?.venue}
                        </p>
                        <p style={{ color: '#cbd5e1', margin: 0, fontSize: '14px', fontWeight: '500' }}>
                            📅 <strong style={{ color: '#94a3b8' }}>Date:</strong> {booking?.event?.date}
                        </p>
                        <p style={{ color: '#cbd5e1', margin: 0, fontSize: '14px', fontWeight: '500' }}>
                            ⏰ <strong style={{ color: '#94a3b8' }}>Time:</strong> {booking?.event?.time || '06:00 PM'}
                        </p>
                    </div>

                    {/* ✂️ TICKET SEPARATOR DASHED LINE WITH SIDE NOTCHES */}
                    <div style={{ position: 'relative', margin: '25px 0' }}>
                        {/* Left Rounded Cutout */}
                        <div style={{ position: 'absolute', left: '-42px', top: '-10px', width: '20px', height: '20px', backgroundColor: '#0f172a', borderRadius: '50%', borderRight: '1px solid #334155' }}></div>
                        {/* Dashed Separator */}
                        <hr style={{ border: 'none', borderTop: '2px dashed #475569', margin: 0 }} />
                        {/* Right Rounded Cutout */}
                        <div style={{ position: 'absolute', right: '-42px', top: '-10px', width: '20px', height: '20px', backgroundColor: '#0f172a', borderRadius: '50%', borderLeft: '1px solid #334155' }}></div>
                    </div>

                    {/* SEAT & STATUS GRID */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '30px', backgroundColor: '#0f172a', padding: '15px', borderRadius: '16px', border: '1px solid #334155' }}>
                        <div>
                            <span style={{ display: 'block', color: '#64748b', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '4px' }}>Seat No</span>
                            <span style={{ fontSize: '22px', color: '#ffffff', fontWeight: '800' }}>{booking?.seat?.seat_number}</span>
                        </div>
                        <div style={{ width: '1px', backgroundColor: '#334155' }}></div>
                        <div>
                            <span style={{ display: 'block', color: '#64748b', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '4px' }}>Status</span>
                            <span style={{ 
                                display: 'inline-block',
                                backgroundColor: booking?.status === 'Paid' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(234, 179, 8, 0.15)', 
                                color: booking?.status === 'Paid' ? '#4ade80' : '#facc15',
                                padding: '2px 12px',
                                borderRadius: '50px',
                                fontSize: '14px', 
                                fontWeight: '700' 
                            }}>
                                {booking?.status}
                            </span>
                        </div>
                    </div>

                    {/* 📱 DIGITAL QR CODE SCANNABLE CONTAINER */}
                    <div style={{ 
                        backgroundColor: '#ffffff', // QR එක ස්කෑන් වෙන්න සුදු පසුබිම අත්‍යවශ්‍යයි
                        padding: '18px', 
                        borderRadius: '20px', 
                        display: 'inline-block', 
                        marginBottom: '10px',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
                    }}>
                        <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${booking?.confirmation_code}`} 
                            alt="Ticket QR Code" 
                            style={{ width: '160px', height: '160px', display: 'block' }}
                        />
                    </div>
                    <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>
                        Scan code at the entrance gate
                    </p>
                </div>

                {/* TICKET ACTION BUTTONS FOOTER */}
                <div style={{ 
                    backgroundColor: '#0f172a', 
                    padding: '20px 30px', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    borderTop: '1px solid #334155' 
                }}>
                    <button 
                        onClick={() => navigate('/my-bookings')}
                        style={{ 
                            backgroundColor: 'transparent', 
                            color: '#94a3b8', 
                            border: '1px solid #475569', 
                            padding: '10px 24px', 
                            borderRadius: '50px', 
                            cursor: 'pointer', 
                            fontWeight: '600',
                            fontSize: '13px',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                        onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                    >
                        ⬅️ Back
                    </button>
                    <button 
                        onClick={() => window.print()}
                        style={{ 
                            backgroundColor: '#00d2ff', 
                            color: '#120f2d', 
                            border: 'none', 
                            padding: '11px 26px', 
                            borderRadius: '50px', 
                            cursor: 'pointer', 
                            fontWeight: '800',
                            fontSize: '13px',
                            boxShadow: '0 4px 14px rgba(0, 210, 255, 0.3)',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#00b8e6'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#00d2ff'}
                    >
                        Print Pass 🖨️
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ViewTicket;