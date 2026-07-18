import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminEventManagement() {
    const [pendingEvents, setPendingEvents] = useState([]);
    const [allEvents, setAllEvents] = useState([]);
    const [eventSubTab, setEventSubTab] = useState('pending'); // 'pending' හෝ 'all' మාරු කරන්න
    const [message, setMessage] = useState('');
    const token = localStorage.getItem('token');

    // පිටුව Load වෙද්දී සහ Sub-Tab එක මාරු වෙද්දී ඩේටා Fetch කරනවා
    useEffect(() => {
        fetchEvents();
    }, [eventSubTab]);

    const fetchEvents = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            
            if (eventSubTab === 'pending') {
                const res = await axios.get('http://127.0.0.1:8000/api/admin/events/pending', config);
                setPendingEvents(res.data.events || []);
            } else {
                const res = await axios.get('http://127.0.0.1:8000/api/admin/events', config);
                setAllEvents(res.data.events || []);
            }
        } catch (err) {
            console.error("Failed to fetch events:", err);
        }
    };

    const handleStatusUpdate = async (eventId, newStatus) => {
        if (window.confirm(`Are you sure you want to change status to ${newStatus}?`)) {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const res = await axios.put(`http://127.0.0.1:8000/api/admin/events/${eventId}/status`, { status: newStatus }, config);
                
                setMessage(res.data.message);
                setTimeout(() => setMessage(''), 3000);
                
                fetchEvents();
            } catch (err) {
                console.error("Status update failed:", err);
                alert("Failed to update status.");
            }
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>📅 Event Approval & History</h2>
            
            {message && <div style={styles.alertSuccess}>{message}</div>}

            {/* --- 🔘 SUB TABS BUTTONS --- */}
            <div style={styles.tabContainer}>
                <button 
                    onClick={() => setEventSubTab('pending')}
                    style={eventSubTab === 'pending' ? styles.activeSubTab : styles.inactiveSubTab}
                >
                    ⏳ Pending Requests ({pendingEvents.length})
                </button>
                <button 
                    onClick={() => setEventSubTab('all')}
                    style={eventSubTab === 'all' ? styles.activeSubTab : styles.inactiveSubTab}
                >
                    📂 All Events History ({allEvents.length})
                </button>
            </div>

            {/* --- ⏳ TAB 1: PENDING EVENTS VIEW --- */}
            {eventSubTab === 'pending' && (
                <div style={styles.tableCard}>
                    {pendingEvents.length === 0 ? <p style={styles.noData}>No pending approval requests.</p> : (
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeaderRow}>
                                    <th style={styles.th}>Event Title</th>
                                    <th style={styles.th}>Venue</th>
                                    <th style={styles.th}>Price</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingEvents.map(event => (
                                    <tr key={event.id} style={styles.tableRow}>
                                        <td style={styles.td}><b>{event.title}</b></td>
                                        <td style={styles.td}>{event.venue}</td>
                                        <td style={styles.td}>LKR {event.price}</td>
                                        <td style={styles.td}>
                                            <button onClick={() => handleStatusUpdate(event.id, 'Approved')} style={styles.approveBtn}>✅ Approve</button>
                                            <button onClick={() => handleStatusUpdate(event.id, 'Rejected')} style={styles.rejectBtn}>❌ Reject</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* --- 📂 TAB 2: ALL EVENTS HISTORY VIEW --- */}
            {eventSubTab === 'all' && (
                <div style={styles.tableCard}>
                    {allEvents.length === 0 ? <p style={styles.noData}>No events recorded in the system.</p> : (
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeaderRow}>
                                    <th style={styles.th}>Event Title</th>
                                    <th style={styles.th}>Venue</th>
                                    <th style={styles.th}>Current Status</th>
                                    <th style={styles.th}>Change Decision</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allEvents.map(event => (
                                    <tr key={event.id} style={styles.tableRow}>
                                        <td style={styles.td}><b>{event.title}</b></td>
                                        <td style={styles.td}>{event.venue}</td>
                                        <td style={styles.td}>
                                            <span style={{
                                                ...styles.statusBadge,
                                                backgroundColor: event.status === 'Approved' ? '#def7ec' : event.status === 'Articles' || event.status === 'Rejected' ? '#fde8e8' : '#fef9c3',
                                                color: event.status === 'Approved' ? '#03543f' : event.status === 'Rejected' ? '#9b1c1c' : '#713f12'
                                            }}>
                                                {event.status}
                                            </span>
                                        </td>
                                        <td style={styles.td}>
                                            {event.status === 'Pending' && (
                                                <>
                                                    <button onClick={() => handleStatusUpdate(event.id, 'Approved')} style={styles.approveBtn}>Approve</button>
                                                    <button onClick={() => handleStatusUpdate(event.id, 'Rejected')} style={styles.rejectBtn}>Reject</button>
                                                </>
                                            )}
                                            {event.status === 'Approved' && (
                                                <button onClick={() => handleStatusUpdate(event.id, 'Rejected')} style={styles.cancelApprovalBtn}>🛑 Cancel Approval</button>
                                            )}
                                            {event.status === 'Rejected' && (
                                                <button onClick={() => handleStatusUpdate(event.id, 'Approved')} style={styles.reApproveBtn}>🔄 Re-Approve</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}

// --- Dashboard එකට Match වෙන ලෙස සකසන ලද CSS Styles ---
const styles = {
    container: {
        padding: '30px',
        fontFamily: "'Inter', sans-serif"
    },
    title: {
        color: '#0f172a',
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '24px'
    },
    alertSuccess: {
        color: '#03543f',
        backgroundColor: '#def7ec',
        padding: '12px 16px',
        borderRadius: '8px',
        fontWeight: '600',
        marginBottom: '20px',
        fontSize: '14px',
        border: '1px solid #bcf0da'
    },
    tabContainer: {
        display: 'flex',
        gap: '12px',
        marginBottom: '24px'
    },
    inactiveSubTab: {
        padding: '10px 20px',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        backgroundColor: '#fff',
        color: '#64748b',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px',
        transition: 'all 0.2s ease'
    },
    activeSubTab: {
        padding: '10px 20px',
        border: '1px solid #0f172a',
        borderRadius: '8px',
        backgroundColor: '#0f172a', // Dashboard Background එකට Match කරා
        color: '#ffffff',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px'
    },
    tableCard: {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        border: '1px solid #f1f5f9',
        overflow: 'hidden',
        padding: '8px'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left'
    },
    tableHeaderRow: {
        backgroundColor: '#f8fafc',
        borderBottom: '2px solid #edf2f7'
    },
    th: {
        padding: '16px',
        color: '#475569',
        fontWeight: '600',
        fontSize: '14px'
    },
    tableRow: {
        borderBottom: '1px solid #f1f5f9',
        transition: 'background-color 0.2s ease',
        ':hover': { backgroundColor: '#f8fafc' }
    },
    td: {
        padding: '16px',
        color: '#334155',
        fontSize: '14px',
        verticalAlign: 'middle'
    },
    noData: {
        color: '#64748b',
        textAlign: 'center',
        padding: '30px',
        fontSize: '14px'
    },
    statusBadge: {
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-block'
    },
    // Buttons Design 
    approveBtn: {
        backgroundColor: '#10b981',
        color: 'white',
        border: 'none',
        padding: '8px 14px',
        marginRight: '8px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px',
        transition: 'background-color 0.2s'
    },
    rejectBtn: {
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px',
        transition: 'background-color 0.2s'
    },
    cancelApprovalBtn: {
        backgroundColor: '#f97316',
        color: 'white',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px'
    },
    reApproveBtn: {
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px'
    }
};

export default AdminEventManagement;