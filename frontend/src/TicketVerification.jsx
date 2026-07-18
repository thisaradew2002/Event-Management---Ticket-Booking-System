import React, { useState } from 'react';
import axios from 'axios';

function TicketVerification({ onVerifySuccess }) {
    const [confirmationCode, setConfirmationCode] = useState('');
    const [scannedTicketDetails, setScannedTicketDetails] = useState(null);
    const [verifyLoading, setVerifyLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleVerifyTicket = async (e) => {
        e.preventDefault();
        if (!confirmationCode) {
            setError('Please enter a confirmation code!');
            return;
        }

        setVerifyLoading(true);
        setMessage('');
        setError('');
        setScannedTicketDetails(null);
        const token = localStorage.getItem('token');

        // 💡 Axios Base URL එක මෙතනටත් එකතු කළා
        axios.defaults.baseURL = 'http://127.0.0.1:8000/api';

        try {
            const response = await axios.post('/bookings/verify', {
                confirmation_code: confirmationCode.trim().toUpperCase()
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setMessage(response.data.message);
            setScannedTicketDetails(response.data.booking_details);
            setVerifyLoading(false);
            
            if (onVerifySuccess) {
                onVerifySuccess();
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed.');
            if (err.response?.data?.booking_details) {
                setScannedTicketDetails(err.response.data.booking_details);
            }
            setVerifyLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', paddingTop: '20px' }}>
            <div style={{ width: '100%', maxWidth: '550px', backgroundColor: '#f9f9f9', padding: '35px', borderRadius: '16px', border: '1px solid #eee', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h2 style={{ marginBottom: '8px', textAlign: 'center', color: '#120f2d' }}>🎟️ Gate Ticket Verification</h2>
                <p style={{ textAlign: 'center', color: '#666', fontSize: '14px', marginBottom: '30px' }}>Enter the customer's unique ticket code to mark attendance.</p>
                
                {message && <p style={{ color: 'green', fontWeight: 'bold', textAlign: 'center', fontSize: '16px', backgroundColor: '#e6f4ea', padding: '10px', borderRadius: '8px' }}>{message}</p>}
                {error && <p style={{ color: 'red', fontWeight: 'bold', textAlign: 'center', fontSize: '16px', backgroundColor: '#fce8e6', padding: '10px', borderRadius: '8px' }}>{error}</p>}

                <form onSubmit={handleVerifyTicket} style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
                    <input 
                        type="text" 
                        placeholder="Enter Code (e.g., TIC-XXXXX)" 
                        value={confirmationCode}
                        onChange={(e) => setConfirmationCode(e.target.value)}
                        style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '16px', fontWeight: 'bold', textTransform: 'uppercase' }}
                    />
                    <button 
                        type="submit" 
                        disabled={verifyLoading}
                        style={{ padding: '0 25px', backgroundColor: '#120f2d', color: '#00d2ff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                        {verifyLoading ? 'Checking...' : 'Verify'}
                    </button>
                </form>

                {/* Ticket Details Card */}
                {scannedTicketDetails && (
                    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff', marginTop: '15px' }}>
                        <h4 style={{ margin: '0 0 15px 0', borderBottom: '1px solid #eee', paddingBottom: '8px', color: '#333' }}>📋 Attendee Information</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666' }}>Name:</span>
                                <strong>{scannedTicketDetails.user?.name}</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666' }}>Event:</span>
                                <strong>{scannedTicketDetails.event?.title}</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666' }}>Seat No:</span>
                                <strong style={{ color: '#007bff' }}>{scannedTicketDetails.seat?.seat_number}</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#666' }}>Live Attendance Status:</span>
                                <span style={{ 
                                    fontWeight: 'bold', 
                                    padding: '3px 10px', 
                                    borderRadius: '5px', 
                                    fontSize: '12px',
                                    color: 'white',
                                    backgroundColor: scannedTicketDetails.status === 'Checked-In' ? '#dc3545' : '#28a745'
                                }}>
                                    {scannedTicketDetails.status}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TicketVerification;