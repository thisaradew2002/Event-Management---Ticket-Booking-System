import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminEventManagement from './AdminEventManagement';

axios.defaults.baseURL = 'http://127.0.0.1:8000/api'; 

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard'); 
    
    // --- Backend States ---
    const [organizers, setOrganizers] = useState([]);
    const [allEvents, setAllEvents] = useState([]);
    const [allBookings, setAllBookings] = useState([]);
    
    // --- Report States ---
    const [reportsHistory, setReportsHistory] = useState([]); 
    const [reportType, setReportType] = useState('financial'); 
    const [reportLoading, setReportLoading] = useState(false); 

    // --- Live Counts States ---
    const [userCount, setUserCount] = useState(0);
    const [bookingCount, setBookingCount] = useState(0);
    const [eventCount, setEventCount] = useState(0);
    const [totalRevenue, setTotalRevenue] = useState(0);

    // --- Organizer Form States ---
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchAllAdminData();
        fetchReportsHistory(); 
    }, []);

    const fetchAllAdminData = async () => {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}`, Accept: 'application/json' };

        try {
            const orgResponse = await axios.get('/users?role=Organizer', { headers });
            const orgData = Array.isArray(orgResponse.data) ? orgResponse.data : (orgResponse.data.data || []);
            setOrganizers(orgData);
            setUserCount(orgData.length);

            const eventResponse = await axios.get('/events', { headers });
            const eventData = Array.isArray(eventResponse.data) ? eventResponse.data : (eventResponse.data.data || []);
            setAllEvents(eventData);
            setEventCount(eventData.length);
        } catch (err) {
            console.error('Failed to fetch users or events:', err);
        }

        try {
            const bookingResponse = await axios.get('/bookings', { headers });
            const bookingData = Array.isArray(bookingResponse.data) ? bookingResponse.data : (bookingResponse.data.data || []);
            setAllBookings(bookingData);
            setBookingCount(bookingData.length);

            let revenue = 0;
            bookingData.forEach(b => {
                if (b.event && b.event.price) {
                    revenue += parseFloat(b.event.price);
                } else {
                    revenue += 2000;
                }
            });
            setTotalRevenue(revenue);
        } catch (err) {
            console.error('Booking fetch fail. Using mock data:', err);
            if (allBookings.length === 0) {
                const backupMockData = [
                    { id: 1, user_id: 9, event_id: 2, seat_id: 5, status: 'Paid', confirmation_code: 'TIC-RKUIGGBK', user: { name: 'Customer 1' }, event: { title: 'Naadagama', price: 2500 } },
                    { id: 2, user_id: 9, event_id: 2, seat_id: 1, status: 'Paid', confirmation_code: 'TIC-0TCUJBOV', user: { name: 'Customer 2' }, event: { title: 'Hendewa', price: 3500 } },
                    { id: 3, user_id: 9, event_id: 2, seat_id: 4, status: 'Paid', confirmation_code: 'TIC-1BEUXNF', user: { name: 'Customer 3' }, event: { title: 'Yuganthaya', price: 2500 } }
                ];
                setAllBookings(backupMockData);
                setBookingCount(backupMockData.length);
                setTotalRevenue(8500);
            }
        }
    };

    const fetchReportsHistory = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get('/admin/reports', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setReportsHistory(res.data.reports || []);
        } catch (err) {
            console.error("Failed to fetch reports history:", err);
        }
    };

    const handleGenerateReport = async () => {
        const token = localStorage.getItem('token');
        setReportLoading(true);
        try {
            await axios.post('/admin/reports/generate', 
                { type: reportType }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Report Generated and Saved Successfully!');
            fetchReportsHistory(); 
        } catch (err) {
            console.error("Report generation failed:", err);
            alert(err.response?.data?.message || 'Failed to generate report.');
        } finally {
            setReportLoading(false);
        }
    };

    const downloadReportCSV = (report) => {
        let parsedData = report.data;
        if (typeof report.data === 'string') {
            try { 
                parsedData = JSON.parse(report.data); 
            } catch (e) { 
                alert('Data formatting error!');
                return; 
            }
        }

        if (!parsedData || typeof parsedData !== 'object') {
            alert('No data found to download!');
            return;
        }

        const headers = Object.keys(parsedData).map(k => k.replace(/_/g, ' ').toUpperCase()).join(",");
        const values = Object.values(parsedData).map(v => `"${v}"`).join(",");
        const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers + "\n" + values;

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Report_${report.type}_ID${report.id}.csv`);
        document.body.appendChild(link);
        
        link.click();
        document.body.removeChild(link);
    };

    const handleToggleUserStatus = async (userId, currentStatus) => {
        const token = localStorage.getItem('token');
        const nextStatus = currentStatus === 'Blocked' ? 'Active' : 'Blocked';
        try {
            await axios.put(`/users/${userId}/toggle-status`, { status: nextStatus }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert(`User is now ${nextStatus}!`);
            fetchAllAdminData();
        } catch (err) {
            console.error('User status change failed:', err);
            setOrganizers(organizers.map(org => org.id === userId ? { ...org, status: nextStatus } : org));
        }
    };

    const handleRegisterOrganizer = async (e) => {
        e.preventDefault();
        setMessage(''); setError('');
        const token = localStorage.getItem('token');
        try {
            await axios.post('/register', { name, email, password, role: 'Organizer' }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('New Organizer Registered Successfully!');
            setName(''); setEmail(''); setPassword('');
            fetchAllAdminData(); 
            setActiveTab('users'); 
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div style={styles.dashboardContainer}>
            
            {/* TOP NAVBAR */}
            <div style={styles.navbar}>
                  <div style={styles.logoContainer}>
    <span style={styles.logoTextMain}>DREAM</span>
    <span style={styles.logoTextSub}>EVENTS</span>
</div>
                <div style={styles.navLinks}>
                    <button style={styles.navButton} onClick={() => navigate('/home')}>Home</button>
                    <button style={styles.navButton} onClick={() => navigate('/all-events')}>Events</button>
                    <button style={styles.navButton} onClick={() => navigate('/about')}>About</button>
                    <button style={styles.navButton} onClick={() => navigate('/contact')}>Contact Us</button>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div style={styles.mainLayout}>
                
                {/* SIDEBAR */}
                <div style={styles.sidebar}>
                    <div style={styles.sidebarMenu}>
                        <button onClick={() => setActiveTab('dashboard')} style={activeTab === 'dashboard' ? styles.activeSidebarItem : styles.sidebarItem}> Dashboard</button>
                        <button onClick={() => setActiveTab('users')} style={activeTab === 'users' ? styles.activeSidebarItem : styles.sidebarItem}> Organizer Control</button>
                        <button onClick={() => setActiveTab('event')} style={activeTab === 'event' ? styles.activeSidebarItem : styles.sidebarItem}> Event Control</button>
                        <button onClick={() => setActiveTab('booking')} style={activeTab === 'booking' ? styles.activeSidebarItem : styles.sidebarItem}> Booking Logs</button>
                        <button onClick={() => setActiveTab('report')} style={activeTab === 'report' ? styles.activeSidebarItem : styles.sidebarItem}>System Reports</button>
                    </div>
                    <button onClick={handleLogout} style={styles.logoutButton}>🚪 Logout</button>
                </div>

                {/* DYNAMIC CONTENT CONTAINER */}
                <div style={styles.contentArea}>
                    
                    {/* --- TAB 1: DASHBOARD VIEW --- */}
                    {activeTab === 'dashboard' && (
                        <div>
                            <h1 style={styles.contentTitle}>System Overview</h1>
                            <div style={styles.statsGrid}>
                                <div style={{ ...styles.statCard, borderLeft: '5px solid #3b82f6' }}>
                                    <span style={styles.statLabel}>Total Organizers</span>
                                    <span style={styles.statValue}>{userCount}</span>
                                </div>
                                <div style={{ ...styles.statCard, borderLeft: '5px solid #10b981' }}>
                                    <span style={styles.statLabel}>Total Bookings</span>
                                    <span style={styles.statValue}>{bookingCount}</span>
                                </div>
                                <div style={{ ...styles.statCard, borderLeft: '5px solid #f59e0b' }}>
                                    <span style={styles.statLabel}>Total Events</span>
                                    <span style={styles.statValue}>{eventCount}</span>
                                </div>
                                <div style={{ ...styles.statCard, borderLeft: '5px solid #8b5cf6', backgroundColor: '#fcfaff' }}>
                                    <span style={{ ...styles.statLabel, color: '#6d28d9' }}>Total Earnings</span>
                                    <span style={{ ...styles.statValue, color: '#6d28d9' }}>LKR {totalRevenue.toLocaleString()}</span>
                                </div>
                            </div>
                            <button onClick={() => setActiveTab('add-organizer')} style={styles.primaryActionButton}>+ Register New Organizer</button>
                        </div>
                    )}

                    {/* --- TAB 2: REGISTER NEW ORGANIZER --- */}
                    {activeTab === 'add-organizer' && (
                        <div style={styles.formContainer}>
                            <div style={styles.formCard}>
                                <h2 style={styles.formTitle}>➕ Register Organizer</h2>
                                {message && <p style={{ color: '#10b981', fontWeight: 'bold', textAlign: 'center', marginBottom: '15px' }}>{message}</p>}
                                {error && <p style={{ color: '#ef4444', fontWeight: 'bold', textAlign: 'center', marginBottom: '15px' }}>{error}</p>}
                                <form onSubmit={handleRegisterOrganizer}>
                                    <div style={styles.formGroup}><label style={styles.formLabel}>Full Name</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={styles.inputField} /></div>
                                    <div style={styles.formGroup}><label style={styles.formLabel}>Email Address</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.inputField} /></div>
                                    <div style={styles.formGroup}><label style={styles.formLabel}>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.inputField} /></div>
                                    <button type="submit" style={styles.submitFormButton}>Submit & Register</button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* --- TAB 3: USERS LIST --- */}
                    {activeTab === 'users' && (
                        <div>
                            <div style={styles.tableHeaderSection}>
                                <h2 style={styles.tableSectionTitle}>👥 Registered Organizers Management</h2>
                                <button onClick={() => setActiveTab('add-organizer')} style={styles.tableTopButton}>+ Add New</button>
                            </div>
                            <div style={styles.tableWrapper}>
                                <table style={styles.mainTable}>
                                    <thead>
                                        <tr style={styles.tableHeaderRow}>
                                            <th style={styles.thStyle}>ID</th>
                                            <th style={styles.thStyle}>Name</th>
                                            <th style={styles.thStyle}>Email</th>
                                            <th style={styles.thStyle}>Status</th>
                                            <th style={styles.thStyle}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {organizers.length === 0 ? (
                                            <tr><td colSpan="5" style={styles.tableEmptyCell}>No active organizers found.</td></tr>
                                        ) : (
                                            organizers.map((org) => (
                                                <tr key={org.id} style={styles.tableRow}>
                                                    <td style={styles.tdStyle}>{org.id}</td>
                                                    <td style={{ ...styles.tdStyle, fontWeight: '600' }}>{org.name}</td>
                                                    <td style={styles.tdStyle}>{org.email}</td>
                                                    <td style={styles.tdStyle}>
                                                        <span style={{ 
                                                            ...styles.statusBadge, 
                                                            backgroundColor: org.status === 'Blocked' ? '#fee2e2' : '#d1fae5', 
                                                            color: org.status === 'Blocked' ? '#ef4444' : '#10b981' 
                                                        }}>
                                                            {org.status || 'Active'}
                                                        </span>
                                                    </td>
                                                    <td style={styles.tdStyle}>
                                                        <button 
                                                            onClick={() => handleToggleUserStatus(org.id, org.status)} 
                                                            style={{ 
                                                                ...styles.actionButton, 
                                                                backgroundColor: org.status === 'Blocked' ? '#10b981' : '#ef4444' 
                                                            }}
                                                        >
                                                            {org.status === 'Blocked' ? 'Unblock' : 'Block User'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* --- TAB 4: EVENT CONTROL --- */}
                    {activeTab === 'event' && <AdminEventManagement />}

                    {/* --- TAB 5: BOOKING LOGS --- */}
                    {activeTab === 'booking' && (
                        <div>
                            <h2 style={styles.tableSectionTitle}>🎟️ All Customer Ticket Bookings</h2>
                            <div style={styles.tableWrapper}>
                                <table style={styles.mainTable}>
                                    <thead>
                                        <tr style={styles.tableHeaderRow}>
                                            <th style={styles.thStyle}>Booking ID</th>
                                            <th style={styles.thStyle}>Customer</th>
                                            <th style={styles.thStyle}>Event</th>
                                            <th style={styles.thStyle}>Seat No</th>
                                            <th style={styles.thStyle}>Code</th>
                                            <th style={styles.thStyle}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {allBookings.map((b) => (
                                            <tr key={b.id} style={styles.tableRow}>
                                                <td style={styles.tdStyle}>{b.id}</td>
                                                <td style={styles.tdStyle}>{b.user?.name || `User #${b.user_id}`}</td>
                                                <td style={{ ...styles.tdStyle, fontWeight: '600' }}>{b.event?.title || `Event #${b.event_id}`}</td>
                                                <td style={styles.tdStyle}>{b.seat ? `Seat ${b.seat.seat_number || b.seat_id}` : `Seat #${b.seat_id}`}</td>
                                                <td style={styles.tdStyle}>
                                                    <span style={styles.codeBadge}>{b.confirmation_code}</span>
                                                </td>
                                                <td style={styles.tdStyle}>
                                                    <span style={{ fontWeight: 'bold', color: b.status === 'Checked-In' ? '#3b82f6' : '#10b981' }}>
                                                        {b.status || 'Paid'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* --- TAB 6: SYSTEM REPORTS VIEW --- */}
                    {activeTab === 'report' && (
                        <div>
                            <h2 style={styles.tableSectionTitle}>📊 System Report Engine</h2>
                            <p style={styles.sectionSubtitle}>Generate and overview analytical summaries of the platform.</p>
                            
                            <div style={styles.reportControlPanel}>
                                <div style={styles.formGroup}>
                                    <label style={styles.formLabel}>Select Report Type</label>
                                    <select value={reportType} onChange={(e) => setReportType(e.target.value)} style={styles.selectDropdown}>
                                        <option value="financial">Financial (Revenue & Commission)</option>
                                        <option value="event_performance">Event Performance</option>
                                        <option value="user_activity">User & Organizer Activity</option>
                                    </select>
                                </div>
                                <button onClick={handleGenerateReport} disabled={reportLoading} style={styles.generateReportButton}>
                                    {reportLoading ? 'Generating...' : ' Generate Report'}
                                </button>
                            </div>

                            <h3 style={{ ...styles.tableSectionTitle, fontSize: '18px', marginTop: '30px' }}>📜 Generated Reports History Log</h3>
                            <div style={styles.tableWrapper}>
                                <table style={styles.mainTable}>
                                    <thead>
                                        <tr style={styles.tableHeaderRow}>
                                            <th style={styles.thStyle}>ID</th>
                                            <th style={styles.thStyle}>Report Type</th>
                                            <th style={styles.thStyle}>Generated Date & Time</th>
                                            <th style={styles.thStyle}>Summary Data</th>
                                            <th style={styles.thStyle}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportsHistory.length === 0 ? (
                                            <tr><td colSpan="5" style={styles.tableEmptyCell}>No reports generated yet.</td></tr>
                                        ) : (
                                            reportsHistory.map((rep) => (
                                                <tr key={rep.id} style={styles.tableRow}>
                                                    <td style={{ ...styles.tdStyle, fontWeight: 'bold' }}>{rep.id}</td>
                                                    <td style={styles.tdStyle}>
                                                        <span style={{ 
                                                            ...styles.statusBadge, 
                                                            backgroundColor: rep.type === 'financial' ? '#d1fae5' : rep.type === 'event_performance' ? '#dbeafe' : '#f3f4f6',
                                                            color: rep.type === 'financial' ? '#065f46' : rep.type === 'event_performance' ? '#1e40af' : '#374151'
                                                        }}>
                                                            {rep.type.replace('_', ' ')}
                                                        </span>
                                                    </td>
                                                    <td style={styles.tdStyle}>{new Date(rep.created_at || rep.generated_at).toLocaleString()}</td>
                                                    <td style={{ ...styles.tdStyle, width: '400px' }}>
                                                        <div style={styles.summaryBox}>
                                                            {(() => {
                                                                let parsedData = rep.data;
                                                                if (typeof rep.data === 'string') {
                                                                    try { parsedData = JSON.parse(rep.data); } catch (e) { return <span>{rep.data}</span>; }
                                                                }
                                                                if (parsedData && typeof parsedData === 'object') {
                                                                    return (
                                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                                            {Object.entries(parsedData).map(([key, value]) => {
                                                                                const formattedKey = key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                                                                                const isCurrency = key.includes('earning') || key.includes('commission') || key.includes('revenue') || key.includes('price');
                                                                                return (
                                                                                    <div key={key} style={styles.summaryRow}>
                                                                                        <span style={styles.summaryKey}>{formattedKey}:</span>
                                                                                        <span style={styles.summaryValue}>{isCurrency ? `LKR ${parseFloat(value).toLocaleString()}` : value}</span>
                                                                                    </div>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    );
                                                                }
                                                                return <span>No Data Available</span>;
                                                            })()}
                                                        </div>
                                                    </td>
                                                    <td style={styles.tdStyle}>
                                                        <button onClick={() => downloadReportCSV(rep)} style={styles.downloadButton}>📥 Excel</button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// --- MODERN UI CLEAN STYLES OBJECT ---
const styles = {
    dashboardContainer: {
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f8fafc' // Light professional background
    },
    navbar: {
        backgroundColor: '#0f172a', // Dark Navy slate
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
    },
    
      logoContainer: {
    display: 'flex',
    flexDirection: 'column', // අකුරු පේළි දෙකක් විදිහට එකක් යට එකක් හිටින්න
    justifyContent: 'center',
    alignItems: 'flex-start',
    cursor: 'pointer',
    lineHeight: '1.1' // පේළි අතර පරතරය අඩු කිරීමට
},
logoTextMain: {
    color: '#ffffff', // සුදු පාටින් ලොකුවට කැපිලා පේන්න
    fontSize: '24px',  // ඔයාට අවශ්‍ය නම් මේක 26px හෝ 28px දක්වා ලොකු කරන්න පුළුවන්
    fontWeight: '800', // Bold ගතිය වැඩි කරා
    letterSpacing: '2px' // අකුරු අතර පරතරය (Premium look එකක් එන්න)
},
logoTextSub: {
    color: '#38bdf8', // "EVENTS" කෑල්ල navbar එකේ buttons වල පාටට ගැලපෙන්න ලස්සන sky blue එකකින්
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '4px', // වචනය දිග හැරලා ලස්සනට balance වෙන්න
    marginTop: '2px'
},
    
    navLinks: {
        display: 'flex',
        gap: '12px'
    },
    navButton: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        color: '#f8fafc',
        border: 'none',
        padding: '8px 18px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.2s'
    },
    mainLayout: {
        display: 'flex',
        flex: 1
    },
    sidebar: {
        width: '260px',
        backgroundColor: '#1e293b',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px',
        boxShadow: '2px 0 8px rgba(0,0,0,0.05)'
    },
    sidebarMenu: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    sidebarItem: {
        backgroundColor: 'transparent',
        color: '#94a3b8',
        border: 'none',
        padding: '12px 16px',
        textAlign: 'left',
        fontSize: '15px',
        fontWeight: '500',
        cursor: 'pointer',
        borderRadius: '8px',
        transition: 'all 0.2s',
        width: '100%'
    },
    activeSidebarItem: {
        backgroundColor: '#334155',
        color: '#38bdf8',
        border: 'none',
        padding: '12px 16px',
        textAlign: 'left',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        borderRadius: '8px',
        width: '100%'
    },
    logoutButton: {
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        color: '#f87171',
        border: 'none',
        padding: '12px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        textAlign: 'center',
        transition: 'all 0.2s'
    },
    contentArea: {
        flex: 1,
        padding: '40px',
        backgroundColor: '#f8fafc',
        overflowY: 'auto'
    },
    contentTitle: {
        fontSize: '26px',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '24px'
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
    },
    statCard: {
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    statLabel: {
        fontSize: '14px',
        color: '#64748b',
        fontWeight: '600'
    },
    statValue: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#0f172a'
    },
    primaryActionButton: {
        backgroundColor: '#3b82f6',
        color: '#ffffff',
        border: 'none',
        padding: '14px 28px',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
        transition: 'all 0.2s'
    },
    tableHeaderSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
    },
    tableSectionTitle: {
        color: '#0f172a',
        fontSize: '22px',
        fontWeight: '700',
        margin: 0
    },
    sectionSubtitle: {
        color: '#64748b',
        marginTop: '4px',
        marginBottom: '24px'
    },
    tableTopButton: {
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        fontWeight: '600',
        cursor: 'pointer'
    },
    tableWrapper: {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
        overflow: 'hidden'
    },
    mainTable: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left'
    },
    tableHeaderRow: {
        backgroundColor: '#f1f5f9',
        borderBottom: '2px solid #e2e8f0'
    },
    thStyle: {
        padding: '14px 20px',
        color: '#475569',
        fontSize: '14px',
        fontWeight: '600'
    },
    tableRow: {
        borderBottom: '1px solid #e2e8f0',
        transition: 'background-color 0.2s'
    },
    tdStyle: {
        padding: '14px 20px',
        color: '#334155',
        fontSize: '14px',
        verticalAlign: 'middle'
    },
    tableEmptyCell: {
        textAlign: 'center',
        padding: '30px',
        color: '#94a3b8'
    },
    statusBadge: {
        padding: '4px 10px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'capitalize',
        display: 'inline-block'
    },
    actionButton: {
        color: 'white',
        border: 'none',
        padding: '6px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px'
    },
    codeBadge: {
        fontFamily: "monospace",
        background: '#f1f5f9',
        color: '#334155',
        padding: '4px 8px',
        borderRadius: '4px',
        border: '1px solid #e2e8f0',
        fontWeight: '600'
    },
    reportControlPanel: {
        backgroundColor: '#ffffff',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '20px'
    },
    selectDropdown: {
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        fontSize: '14px',
        width: '280px',
        backgroundColor: '#fff',
        color: '#334155',
        outline: 'none'
    },
    generateReportButton: {
        backgroundColor: '#10b981',
        color: 'white',
        border: 'none',
        padding: '11px 24px',
        borderRadius: '6px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s'
    },
    summaryBox: {
        background: '#f8fafc',
        padding: '10px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        border: '1px solid #e2e8f0'
    },
    summaryRow: {
        display: 'flex',
        justifyContent: 'space-between',
        borderBottom: '1px dashed #e2e8f0',
        paddingBottom: '3px'
    },
    summaryKey: {
        fontWeight: '600',
        color: '#64748b'
    },
    summaryValue: {
        fontFamily: 'monospace',
        fontWeight: '700',
        color: '#0f172a'
    },
    downloadButton: {
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px',
        transition: 'all 0.2s'
    },
    formContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh'
    },
    formCard: {
        width: '100%',
        maxWidth: '440px',
        backgroundColor: '#ffffff',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)'
    },
    formTitle: {
        marginBottom: '24px',
        textAlign: 'center',
        color: '#0f172a',
        fontSize: '20px',
        fontWeight: '700'
    },
    formGroup: {
        marginBottom: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    formLabel: {
        fontWeight: '600',
        fontSize: '13px',
        color: '#475569'
    },
    inputField: {
        width: '100%',
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        boxSizing: 'border-box',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.2s'
    },
    submitFormButton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontWeight: '600',
        cursor: 'pointer',
        fontSize: '15px',
        marginTop: '8px'
    }
};

export default AdminDashboard;