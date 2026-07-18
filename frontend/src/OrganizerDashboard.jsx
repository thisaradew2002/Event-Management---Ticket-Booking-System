import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TicketVerification from './TicketVerification'; 

function OrganizerDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard'); 
    const [events, setEvents] = useState([]); 
    const [allBookings, setAllBookings] = useState([]); 

    // --- Live Counts States ---
    const [eventCount, setEventCount] = useState(0);
    const [ticketSoldCount, setTicketSoldCount] = useState(0);
    const [totalEarnings, setTotalEarnings] = useState(0);

    // --- Create/Edit Event Form States ---
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [venue, setVenue] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [totalSeats, setTotalSeats] = useState(''); 
    const [imageFile, setImageFile] = useState(null); 
    
    // --- Edit Mode States ---
    const [isEditing, setIsEditing] = useState(false);
    const [editingEventId, setEditingEventId] = useState(null);

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Data Loading on Tab Change
    useEffect(() => {
        fetchAllOrganizerData();
        setMessage('');
        setError('');
    }, [activeTab]);

    const fetchAllOrganizerData = async () => {
        const token = localStorage.getItem('token');
        axios.defaults.baseURL = 'http://127.0.0.1:8000/api'; 

        try {
            const eventResponse = await axios.get('/organizer/events', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const eventData = Array.isArray(eventResponse.data) ? eventResponse.data : (eventResponse.data.data || []);
            setEvents(eventData);
            setEventCount(eventData.length);

            // 2. Get Bookings
            const bookingResponse = await axios.get('/bookings', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const bookingData = Array.isArray(bookingResponse.data) ? bookingResponse.data : (bookingResponse.data.data || []);
            
            setAllBookings(bookingData);
            setTicketSoldCount(bookingData.length);

            // 3. Calculate Earnings
            let earnings = 0;
            bookingData.forEach(b => {
                if (b.event && b.event.price) {
                    earnings += parseFloat(b.event.price);
                }
            });
            setTotalEarnings(earnings);

        } catch (err) {
            console.error('Failed to load organizer data:', err);
        }
    };

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setMessage(''); setError('');
        const token = localStorage.getItem('token');

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('date', date);
        formData.append('venue', venue);
        formData.append('price', parseFloat(price));
        formData.append('category', category);
        formData.append('total_seats', parseInt(totalSeats)); 
        if (imageFile) {
            formData.append('image', imageFile); 
        }

        try {
            await axios.post('/events', formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data' 
                }
            });

            setMessage('🎉 Event Created & Image Uploaded Successfully!');
            clearForm();
            setActiveTab('my-event'); 
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create event.');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            const token = localStorage.getItem('token');
            try {
                await axios.delete(`/events/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMessage('Event deleted successfully!');
                fetchAllOrganizerData(); 
            } catch (err) {
                setError('Failed to delete event.');
            }
        }
    };

    const openEditModal = (event) => {
        setIsEditing(true);
        setEditingEventId(event.id);
        setTitle(event.title || '');
        setDescription(event.description || '');
        
        if (event.date) {
            const formattedDate = event.date.replace(' ', 'T').substring(0, 16);
            setDate(formattedDate);
        } else {
            setDate('');
        }
        
        setVenue(event.venue || '');
        setPrice(event.price || '');
        setCategory(event.category || '');
        setTotalSeats(event.total_seats || '');
        setActiveTab('create-event'); 
    };

    const handleUpdateEvent = async (e) => {
        e.preventDefault();
        setMessage(''); setError('');
        const token = localStorage.getItem('token');

        const formData = new FormData();
        formData.append('_method', 'PUT'); 
        formData.append('title', title);
        formData.append('description', description);
        formData.append('date', date);
        formData.append('venue', venue);
        formData.append('price', parseFloat(price));
        formData.append('category', category);
        formData.append('total_seats', parseInt(totalSeats));
        formData.append('status', 'Pending'); 

        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            await axios.post(`/events/${editingEventId}`, formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            setMessage('✏️ Event Updated & Re-submitted for Admin Approval!');
            setIsEditing(false); 
            setEditingEventId(null);
            clearForm();
            setActiveTab('my-event');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update event.');
        }
    };

    const clearForm = () => {
        setTitle(''); setDescription(''); setDate(''); setVenue(''); 
        setPrice(''); setCategory(''); setTotalSeats(''); setImageFile(null);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div style={{ fontFamily: '"Segoe UI", Roboto, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f0f2f5', color: '#000000' }}>
            
            {/* TOP NAVBAR */}
            <div style={{ backgroundColor: '#0c1524', padding: '14px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                <div style={{ color: '#ffffff', fontSize: '24px', fontWeight: 'bold', letterSpacing: '2px', display: 'flex', flexDirection: 'column', lineHeight: '1' }}>
                    <span>DREAM</span>
                    <span style={{ fontSize: '11px', color: '#38bdf8', letterSpacing: '4px', marginTop: '4px' }}>EVENTS</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={navButtonStyle} onClick={() => navigate('/home')}>Home</button>
                    <button style={navButtonStyle} onClick={() => navigate('/all-events')}>Events</button>
                    <button style={navButtonStyle} onClick={() => navigate('/about')}>About</button>
                    <button style={navButtonStyle} onClick={() => navigate('/contact')}>Contact Us</button>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'flex', flex: 1 }}>
                
                {/* SIDEBAR */}
                <div style={{ width: '240px', backgroundColor: '#162238', padding: '25px 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <button onClick={() => { setActiveTab('dashboard'); setIsEditing(false); }} style={activeTab === 'dashboard' ? activeSidebarItemStyle : sidebarItemStyle}>Dashboard</button>
                    <button onClick={() => { setActiveTab('my-event'); setIsEditing(false); }} style={activeTab === 'my-event' ? activeSidebarItemStyle : sidebarItemStyle}>My Events</button>
                    <button onClick={() => { setActiveTab('create-event'); }} style={activeTab === 'create-event' ? activeSidebarItemStyle : sidebarItemStyle}>
                        {isEditing ? 'Editing Event' : 'Create Event'}
                    </button>
                    <button onClick={() => { setActiveTab('booking'); }} style={activeTab === 'booking' ? activeSidebarItemStyle : sidebarItemStyle}>Bookings</button>
                    <button onClick={() => { setActiveTab('verify-ticket'); }} style={activeTab === 'verify-ticket' ? activeSidebarItemStyle : sidebarItemStyle}>Verify Tickets</button>
                    
                    <button onClick={handleLogout} style={{ ...sidebarItemStyle, marginTop: 'auto', color: '#fca5a5', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: 'none', width: '85%', margin: 'auto auto 10px auto', borderRadius: '8px', padding: '12px' }}>
                        <span>▮</span> Logout
                    </button>
                </div>

                {/* CONTENT AREA */}
                <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column' }}>
                    
                    {message && activeTab !== 'verify-ticket' && <div style={{ color: '#15803d', fontWeight: '600', fontSize: '14px', backgroundColor: '#dcfce7', padding: '12px 20px', borderRadius: '8px', marginBottom: '25px', border: '1px solid #bbf7d0' }}>{message}</div>}
                    {error && activeTab !== 'verify-ticket' && <div style={{ color: '#b91c1c', fontWeight: '600', fontSize: '14px', backgroundColor: '#fee2e2', padding: '12px 20px', borderRadius: '8px', marginBottom: '25px', border: '1px solid #fca5a5' }}>{error}</div>}

                    {/* --- TAB 1: DASHBOARD VIEW --- */}
                    {activeTab === 'dashboard' && (
                        <div>
                            <h2 style={{ fontSize: '26px', fontWeight: '700', color: '#111827', marginBottom: '30px' }}>Welcom Organizer !</h2>
                            
                            <div style={{ display: 'flex', gap: '20px', marginBottom: '35px' }}>
                                <div style={{ ...statCardStyle, borderLeft: '5px solid #3b82f6' }}>
                                    <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: '600' }}>Total Events</span>
                                    <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#000000', marginTop: '10px' }}>{eventCount}</span>
                                </div>
                                <div style={{ ...statCardStyle, borderLeft: '5px solid #10b981' }}>
                                    <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: '600' }}>Total Bookings</span>
                                    <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#000000', marginTop: '10px' }}>{ticketSoldCount}</span>
                                </div>
                                <div style={{ ...statCardStyle, borderLeft: '5px solid #8b5cf6' }}>
                                    <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: '600' }}>Total Earnings</span>
                                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', marginTop: '10px' }}>LKR {totalEarnings.toLocaleString()}</span>
                                </div>
                            </div>
                            
                            <button onClick={() => { setActiveTab('create-event'); setIsEditing(false); clearForm(); }} style={primaryButtonStyle}>
                                + Create New Event
                            </button>
                        </div>
                    )}

                    {/* --- TAB 2: CREATE / EDIT EVENT FORM (Beautifully Centered & Enhanced) --- */}
                    {activeTab === 'create-event' && (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, padding: '10px 0' }}>
                            <div style={{ width: '100%', maxWidth: '680px', backgroundColor: '#ffffff', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)', border: '1px solid #e5e7eb' }}>
                                
                                {/* Form Heading Accent Line */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px' }}>
                                    <div style={{ width: '4px', height: '24px', backgroundColor: isEditing ? '#f59e0b' : '#3b82f6', borderRadius: '2px' }}></div>
                                    <h3 style={{ color: '#111827', fontWeight: '700', fontSize: '22px', margin: 0 }}>
                                        {isEditing ? 'Edit Event Details' : 'Create New Event'}
                                    </h3>
                                </div>

                                <form onSubmit={isEditing ? handleUpdateEvent : handleCreateEvent}>
                                    <div style={formGroupStyle}>
                                        <label style={labelStyle}>Event Title</label>
                                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={inputStyle} placeholder="Enter a catchy title" />
                                    </div>
                                    
                                    <div style={formGroupStyle}>
                                        <label style={labelStyle}>Description</label>
                                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required style={{...inputStyle, height: '100px', resize: 'none', lineHeight: '1.5'}} placeholder="Provide a detailed description of the event..." />
                                    </div>
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Date & Time</label>
                                            <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required style={inputStyle} />
                                        </div>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Venue</label>
                                            <input type="text" value={venue} onChange={(e) => setVenue(e.target.value)} required style={inputStyle} placeholder="e.g. BMICH, Colombo" />
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Ticket Price (LKR)</label>
                                            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required style={inputStyle} placeholder="Rs. 0.00" />
                                        </div>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Total Available Seats</label>
                                            <input type="number" value={totalSeats} onChange={(e) => setTotalSeats(e.target.value)} required style={inputStyle} placeholder="Maximum capacity" />
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Category</label>
                                            <select value={category} onChange={(e) => setCategory(e.target.value)} required style={selectStyle}>
                                                <option value="">Select Category</option>
                                                <option value="Musical">Musical</option>
                                                <option value="Drama">Drama</option>
                                                <option value="Sports">Sports</option>
                                            </select>
                                        </div>
                                        <div style={formGroupStyle}>
                                            <label style={labelStyle}>Event Poster / Banner</label>
                                            <input type="file" accept="image/*" onChange={handleFileChange} style={fileInputStyle} required={!isEditing} />
                                        </div>
                                    </div>

                                    <button type="submit" style={{ ...primaryButtonStyle, width: '100%', marginTop: '25px', padding: '14px', fontSize: '15px', backgroundColor: isEditing ? '#f59e0b' : '#3b82f6', boxShadow: isEditing ? '0 4px 12px rgba(245, 158, 11, 0.2)' : '0 4px 12px rgba(59, 130, 246, 0.3)' }}>
                                        {isEditing ? '🔄 Update & Re-submit Event' : '🚀 Publish Event'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* --- TAB 3: MY EVENTS LIST --- */}
                    {activeTab === 'my-event' && (
                        <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
                            <h3 style={{ marginBottom: '25px', color: '#111827', fontWeight: '700', fontSize: '20px' }}>Managed Events</h3>
                            {events.length === 0 ? <p style={{color: '#6b7280', textAlign: 'center', padding: '30px'}}>You haven't created any events yet.</p> : (
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '2px solid #e5e7eb', color: '#4b5563', fontSize: '14px' }}>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Poster</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Event Title</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Venue</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Seats</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'right' }}>Price</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Category</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Status</th> 
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {events.map((event) => (
                                                <tr key={event.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                                    <td style={tableCellStyle}>
                                                        {event.image_path ? <img src={`http://127.0.0.1:8000/storage/${event.image_path}`} alt="poster" style={{ width: '55px', height: '38px', borderRadius: '6px', objectFit: 'cover' }} /> : <span style={{ fontSize: '11px', color: '#9ca3af' }}>No Image</span>}
                                                    </td>
                                                    <td style={{ ...tableCellStyle, fontWeight: '600', color: '#111827' }}>{event.title}</td>
                                                    <td style={{ ...tableCellStyle, color: '#4b5563' }}>{event.venue}</td>
                                                    <td style={{ ...tableCellStyle, textAlign: 'center', fontWeight: '600' }}>{event.total_seats || 'N/A'}</td>
                                                    <td style={{ ...tableCellStyle, textAlign: 'right', fontWeight: '600' }}>LKR {parseFloat(event.price).toLocaleString()}</td>
                                                    <td style={tableCellStyle}><span style={{ backgroundColor: '#f3f4f6', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', color: '#4b5563' }}>{event.category}</span></td>
                                                    
                                                    <td style={{ ...tableCellStyle, textAlign: 'center' }}>
                                                        <span style={{
                                                            padding: '5px 12px',
                                                            borderRadius: '4px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            backgroundColor: 
                                                                event.status?.toLowerCase() === 'approved' ? '#dcfce7' : 
                                                                event.status?.toLowerCase() === 'rejected' ? '#fee2e2' : '#fef9c3',
                                                            color: 
                                                                event.status?.toLowerCase() === 'approved' ? '#16a34a' : 
                                                                event.status?.toLowerCase() === 'rejected' ? '#dc2626' : '#d97706'
                                                        }}>
                                                            {event.status || 'Pending'}
                                                        </span>
                                                    </td>

                                                    <td style={{ ...tableCellStyle, textAlign: 'center' }}>
                                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                            {event.status?.toLowerCase() !== 'approved' && (
                                                                <button 
                                                                    onClick={() => openEditModal(event)} 
                                                                    style={{ backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                                                                >
                                                                    Edit
                                                                </button>
                                                            )}
                                                            <button 
                                                                onClick={() => handleDeleteEvent(event.id)} 
                                                                style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* --- TAB 4: BOOKINGS RECEIVED --- */}
                    {activeTab === 'booking' && (
                        <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
                            <h3 style={{ marginBottom: '25px', color: '#111827', fontWeight: '700', fontSize: '20px' }}>Bookings Received</h3>
                            {allBookings.length === 0 ? <p style={{color: '#6b7280', textAlign: 'center', padding: '30px'}}>No bookings recorded yet.</p> : (
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '2px solid #e5e7eb', color: '#4b5563', fontSize: '14px' }}>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Booking ID</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Customer</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'left' }}>Event</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Seat No</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Code</th>
                                                <th style={{ ...tableHeaderStyle, textAlign: 'center' }}>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {allBookings.map((b) => (
                                                <tr key={b.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                                    <td style={{ ...tableCellStyle, fontWeight: '600' }}>{b.id}</td>
                                                    <td style={tableCellStyle}>{b.user?.name || `User #${b.user_id}`}</td>
                                                    <td style={{ ...tableCellStyle, color: '#4b5563' }}>{b.event?.title || `Event #${b.event_id}`}</td>
                                                    <td style={{ ...tableCellStyle, textAlign: 'center', fontWeight: '600' }}>{b.seat ? `${b.seat.seat_number || b.seat_id}` : `#${b.seat_id}`}</td>
                                                    <td style={{ ...tableCellStyle, textAlign: 'center' }}><span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }}>{b.confirmation_code}</span></td>
                                                    <td style={{ ...tableCellStyle, textAlign: 'center' }}>
                                                        <span style={{ color: b.status === 'Checked-In' ? '#dc2626' : '#16a34a', fontWeight: '600', fontSize: '12px', backgroundColor: b.status === 'Checked-In' ? '#fee2e2' : '#dcfce7', padding: '4px 10px', borderRadius: '4px' }}>
                                                            {b.status || 'Paid'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* --- TAB 5: TICKET VERIFICATION --- */}
                    {activeTab === 'verify-ticket' && (
                        <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
                            <TicketVerification onVerifySuccess={fetchAllOrganizerData} />
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

// --- UI STYLES ---
const navButtonStyle = { 
    backgroundColor: 'rgba(255,255,255,0.06)', 
    color: '#ffffff', 
    border: 'none', 
    padding: '8px 18px', 
    borderRadius: '20px', 
    fontSize: '13px', 
    fontWeight: '500', 
    cursor: 'pointer'
};

const sidebarItemStyle = { 
    backgroundColor: 'transparent', 
    color: '#94a3b8', 
    border: 'none', 
    padding: '14px 24px', 
    textAlign: 'left', 
    fontSize: '15px', 
    fontWeight: '500',
    cursor: 'pointer', 
    width: '100%',
    transition: 'all 0.15s'
};

const activeSidebarItemStyle = { 
    ...sidebarItemStyle, 
    backgroundColor: '#233554', 
    color: '#38bdf8',
    fontWeight: '600',
    borderLeft: '4px solid #38bdf8'
};

const statCardStyle = { 
    backgroundColor: '#ffffff', 
    flex: 1,
    padding: '22px 24px', 
    borderRadius: '12px', 
    display: 'flex', 
    flexDirection: 'column', 
    boxShadow: '0 4px 10px rgba(0,0,0,0.04)',
    border: '1px solid #e5e7eb'
};

const primaryButtonStyle = {
    backgroundColor: '#3b82f6', 
    color: 'white', 
    border: 'none', 
    padding: '12px 24px', 
    borderRadius: '8px', 
    fontSize: '14px', 
    fontWeight: '600', 
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
    transition: 'all 0.2s'
};

const formGroupStyle = { 
    marginBottom: '20px', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '6px' 
};

const labelStyle = { 
    fontSize: '13px', 
    fontWeight: '600', 
    color: '#4b5563',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
};

const inputStyle = { 
    width: '100%', 
    padding: '11px 14px', 
    borderRadius: '8px', 
    border: '1px solid #d1d5db', 
    boxSizing: 'border-box', 
    fontSize: '14px',
    backgroundColor: '#f9fafb',
    color: '#111827',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s'
};

const selectStyle = {
    ...inputStyle,
    cursor: 'pointer'
};

const fileInputStyle = {
    ...inputStyle,
    padding: '8px 12px',
    cursor: 'pointer'
};

const tableHeaderStyle = { padding: '12px 14px', fontWeight: '600', borderBottom: '2px solid #e5e7eb' };
const tableCellStyle = { padding: '14px', fontSize: '14px', color: '#374151', verticalAlign: 'middle' };

export default OrganizerDashboard;