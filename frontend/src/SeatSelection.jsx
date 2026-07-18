import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function SeatSelection() {
    const { id } = useParams(); // Event ID
    const navigate = useNavigate();
    const token = localStorage.getItem('token'); 
    const [event, setEvent] = useState(null);
    const [seats, setSeats] = useState([]);
    
    // සීට් කිහිපයක් වෙනුවෙන් Array එක
    const [selectedSeats, setSelectedSeats] = useState([]); 
    
    // Confirmation පියවර පාලනය කිරීමට (false = සීට් තෝරනවා, true = කන්ෆර්ම් කරනවා)
    const [isConfirming, setIsConfirming] = useState(false);

    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false); 
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEventAndSeats();
    }, [id]);

    const fetchEventAndSeats = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/events/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEvent(response.data);
            setSeats(response.data.seats || []);
            setLoading(false);
        } catch (err) {
            setError('Failed to load seats. Please try again.');
            setLoading(false);
        }
    };

    const handleSeatClick = (seat) => {
        if (seat.is_booked === 1) return; 

        const isAlreadySelected = selectedSeats.find(s => s.id === seat.id);

        if (isAlreadySelected) {
            setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
        } else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handleConfirmBooking = async () => {
        if (selectedSeats.length === 0) {
            setError('Please select at least one seat!');
            return;
        }

        setMessage('');
        setError('');
        setBookingLoading(true);

        try {
            const bookingPromises = selectedSeats.map(seat => {
                return axios.post('http://127.0.0.1:8000/api/bookings', {
                    event_id: id,
                    seat_id: seat.id
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            });

            await Promise.all(bookingPromises);

            setBookingLoading(false);
            setMessage(`🎉 Success! ${selectedSeats.length} Seats booked successfully!`);
            setSelectedSeats([]);
            
            setTimeout(() => {
                fetchEventAndSeats();
                navigate('/my-bookings');
            }, 2000);

        } catch (err) {
            setBookingLoading(false);
            setError(err.response?.data?.message || 'Booking failed. One of the seats might be already taken.');
        }
    };

    if (loading) return (
        <div style={{ 
            textAlign: 'center', 
            padding: '100px', 
            fontFamily: "'Poppins', sans-serif", 
            color: '#94a3b8',
            fontSize: '18px',
            backgroundColor: '#0f172a', // Dark Loading BG
            minHeight: '100vh'
        }}>
            ⚡ Loading Seat Layout...
        </div>
    );

    const totalPrice = (event?.price || 0) * selectedSeats.length;

    return (
        <div style={{ 
            fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif", 
            backgroundColor: '#f8fafc', // 🎯 මුළු පිටුවේම පස්බිම සිරාම Dark Slate එකක් කළා
            minHeight: '100vh',
            color:' #f8fafc',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* 🧭 NAVIGATION BAR */}
            <Navbar token={token} />

            {/* 🎬 MAIN WRAPPER */}
            <div style={{ padding: '40px 20px', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ 
                    width: '100%',
                    maxWidth: '850px', 
                    backgroundColor: '#1e293b', // 🎯 මැද තියෙන Form Card එක Dark Gray/Blue කළා
                    padding: '40px', 
                    borderRadius: '24px', 
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
                    border: '1px solid #334155'
                }}>
                    
                    {/* 1️⃣ STEP 1: SEAT SELECTION LAYOUT */}
                    {!isConfirming ? (
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ 
                                backgroundColor: 'rgba(99, 102, 241, 0.15)', 
                                color: '#818cf8', 
                                padding: '6px 16px', 
                                borderRadius: '50px', 
                                fontSize: '12px', 
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '1.5px'
                            }}>
                                 Select Your Seats
                    
                            </span>
                            
                            <h2 style={{ color: '#ffffff', fontSize: '2rem', fontWeight: '800', margin: '15px 0 5px 0', letterSpacing: '-0.5px' }}>
                                {event?.title}
                            </h2>
                            <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '40px', fontWeight: '500' }}>
                                📍 {event?.venue} &nbsp;|&nbsp; 💰 Ticket Price: <span style={{ color: '#4ade80', fontWeight: '700' }}>Rs. {event?.price}.00</span>
                            </p>

                            {/* 🎞️ CINEMA CURVED SCREEN (Neon Glow Effect) */}
                            <div style={{ position: 'relative', marginBottom: '10px' }}>
                                <div style={{ 
                                    width: '75%', 
                                    height: '10px', 
                                    background: 'linear-gradient(to bottom, #6366f1, transparent)', 
                                    margin: '0 auto', 
                                    borderRadius: '50% / 100% 100% 0 0',
                                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.6)'
                                }}></div>
                            </div>
                            <p style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '35px', fontWeight: '600' }}>
                                STAGE / SCREEN DIRECTION
                            </p>

                            {/* 🎨 COLOR LEGENDS (Dark Theme Styling) */}
                            <div style={{ 
                                display: 'inline-flex', 
                                justifyContent: 'center', 
                                gap: '30px', 
                                marginBottom: '35px', 
                                fontSize: '13px',
                                backgroundColor: '#0f172a',
                                padding: '12px 30px',
                                borderRadius: '14px',
                                border: '1px solid #334155'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontWeight: '500' }}>
                                    <div style={{ width: '16px', height: '16px', backgroundColor: '#334155', border: '1.5px solid #475569', borderRadius: '4px' }}></div> Available
                               </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontWeight: '500' }}>
                                    <div style={{ width: '16px', height: '16px', backgroundColor: '#7f1d1d', border: '1.5px solid #b91c1c', borderRadius: '4px' }}></div> Booked
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontWeight: '500' }}>
                                    <div style={{ width: '16px', height: '16px', backgroundColor: '#1a78c0', borderRadius: '4px', boxShadow: '0 0 10px rgba(99, 102, 241, 0.5)' }}></div> Selected
                                </div>
                            </div>

                            {error && <p style={{ color: '#f87171', fontWeight: '600', marginBottom: '20px' }}>⚠️ {error}</p>}

                            {/* 🪑 SEATS GRID (Premium Dark Design) */}
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fill, minmax(50px, 1fr))', 
                                gap: '12px', 
                                backgroundColor: '#0f172a', // Grid එක ඇතුළ තද කළු පාටක්
                                padding: '35px', 
                                borderRadius: '20px',
                                marginBottom: '40px',
                                border: '1px solid #334155',
                                boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5)'
                            }}>
                                {seats.map((seat) => {
                                    const isSelected = selectedSeats.some(s => s.id === seat.id);
                                    
                                    // Premium Dark Colors for Seats
                                    let seatBg = '#334155'; 
                                    let seatBorder = '1.5px solid #475569';
                                    let seatColor = '#cbd5e1';
                                    let cursorStyle = 'pointer';
                                    let opacityStyle = 1;
                                    let shadowStyle = 'none';

                                    if (seat.is_booked === 1) {
                                        seatBg = '#7f1d1d'; // Booked ඒවාට තද රතු
                                        seatBorder = '1.5px solid #b91c1c';
                                        seatColor = '#fca5a5';
                                        cursorStyle = 'not-allowed';
                                        opacityStyle = 0.6; 
                                    } else if (isSelected) {
                                        seatBg = '#1a78c0'; // Selected ඒවාට Glowing Purple/Blue
                                        seatBorder = '1.5px solid #6366f1';
                                        seatColor = '#ffffff';
                                        shadowStyle = '0 0 12px rgba(99, 102, 241, 0.6)';
                                    }

                                    return (
                                        <div
                                            key={seat.id}
                                            onClick={() => handleSeatClick(seat)}
                                            style={{
                                                backgroundColor: seatBg,
                                                border: seatBorder,
                                                color: seatColor,
                                                padding: '12px 0',
                                                borderRadius: '8px',
                                                fontWeight: '700',
                                                fontSize: '13px',
                                                cursor: cursorStyle,
                                                textAlign: 'center',
                                                transition: 'all 0.15s ease',
                                                transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                                                boxShadow: shadowStyle,
                                                opacity: opacityStyle
                                            }}
                                            title={`Row: ${seat.row} | Number: ${seat.seat_number}`}
                                        >
                                            {seat.seat_number}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* 💰 SUMMARY BAR */}
                            {selectedSeats.length > 0 && (
                                <div style={{ 
                                    backgroundColor: '#0f172a', 
                                    padding: '20px 30px', 
                                    borderRadius: '16px', 
                                    marginBottom: '35px', 
                                    textAlign: 'left', 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center',
                                    border: '1px solid #334155'
                                }}>
                                    <div>
                                        <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '500' }}>
                                            Selected Seats ({selectedSeats.length}): <b style={{ color: '#818cf8' }}>{selectedSeats.map(s => s.seat_number).join(', ')}</b>
                                        </span>
                                        <h3 style={{ margin: '4px 0 0 0', color: '#ffffff', fontSize: '1.4rem', fontWeight: '800' }}>
                                            Total: <span style={{ color: '#4ade80' }}>Rs. {totalPrice}.00</span>
                                        </h3>
                                    </div>
                                    <button 
                                        onClick={() => setIsConfirming(true)} 
                                        style={{ 
                                            backgroundColor: '#4f46e5', 
                                            color: '#ffffff', 
                                            border: 'none', 
                                            padding: '14px 28px', 
                                            borderRadius: '12px', 
                                            fontWeight: '700', 
                                            fontSize: '14px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
                                        }}
                                    >
                                        Proceed to Checkout ➡️
                                    </button>
                                </div>
                            )}

                            <button 
                                onClick={() => navigate(-1)} 
                                style={{ 
                                    backgroundColor: 'transparent', 
                                    color: '#94a3b8', 
                                    border: '1px solid #475569', 
                                    padding: '12px 35px', 
                                    borderRadius: '12px', 
                                    fontWeight: '600', 
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                Back
                            </button>
                        </div>
                    ) : (
                        
                        /* 2️⃣ STEP 2: DARK BOOKING CONFIRMATION FORM */
                        <div>
                            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                                
                                <h2 style={{ color: '#ffffff', fontSize: '1.8rem', fontWeight: '800', marginTop: '15px', letterSpacing: '-0.5px' }}>
                                    📋 Confirm Your Booking
                                </h2>
                            </div>

                            {message && <div style={{ backgroundColor: '#064e3b', color: '#6ee7b7', padding: '15px', borderRadius: '12px', fontWeight: '600', textAlign: 'center', marginBottom: '25px', border: '1px solid #047857' }}>{message}</div>}
                            {error && <div style={{ backgroundColor: '#7f1d1d', color: '#fca5a5', padding: '15px', borderRadius: '12px', fontWeight: '600', textAlign: 'center', marginBottom: '25px', border: '1px solid #b91c1c' }}>{error}</div>}

                            {/* 🎫 DIGITAL RECEIPT LOOK CARD */}
                            <div style={{ 
                                display: 'flex', 
                                flexDirection: 'column', 
                                gap: '20px', 
                                backgroundColor: '#0f172a', 
                                padding: '30px', 
                                borderRadius: '20px', 
                                marginBottom: '35px',
                                border: '1px solid #334155'
                            }}>
                                <div style={{ display: 'flex', justifycontent: 'space-between', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
                                    <span style={{ color: '#94a3b8', fontWeight: '500' }}>Event Name</span>
                                    <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '16px' }}>{event?.title}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
                                    <span style={{ color: '#94a3b8', fontWeight: '500' }}>Venue / Location</span>
                                    <span style={{ color: '#ffffff', fontWeight: '600' }}>{event?.venue}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
                                    <span style={{ color: '#94a3b8', fontWeight: '500' }}>Date & Time</span>
                                    <span style={{ color: '#ffffff', fontWeight: '600' }}>
                                        {event?.date ? new Date(event.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : ''}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
                                    <span style={{ color: '#94a3b8', fontWeight: '500' }}>Selected Seats</span>
                                    <span style={{ color: '#818cf8', fontWeight: '700', fontSize: '16px' }}>
                                        {selectedSeats.map(s => s.seat_number).join(', ')}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px' }}>
                                    <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '16px' }}>Total Amount Payable</span>
                                    <span style={{ color: '#4ade80', fontWeight: '800', fontSize: '24px' }}>Rs. {totalPrice}.00</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                                <button 
                                    onClick={() => setIsConfirming(false)} 
                                    disabled={bookingLoading}
                                    style={{ 
                                        backgroundColor: 'transparent', 
                                        color: '#94a3b8', 
                                        border: '1px solid #475569', 
                                        padding: '14px 30px', 
                                        borderRadius: '14px', 
                                        fontWeight: '600', 
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    Change Seats
                                </button>
                                <button 
                                    onClick={handleConfirmBooking}
                                    disabled={bookingLoading}
                                    style={{ 
                                        backgroundColor: '#16a34a', 
                                        color: '#ffffff', 
                                        border: 'none', 
                                        padding: '14px 45px', 
                                        borderRadius: '14px', 
                                        fontWeight: '700', 
                                        fontSize: '15px',
                                        cursor: bookingLoading ? 'not-allowed' : 'pointer',
                                        opacity: bookingLoading ? 0.7 : 1,
                                        boxShadow: '0 8px 20px rgba(22, 163, 74, 0.4)',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {bookingLoading ? 'Booking Tickets... ⏳' : 'Confirm Your Booking'}
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default SeatSelection;