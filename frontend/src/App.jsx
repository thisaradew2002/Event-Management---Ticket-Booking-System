import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './LandingPage'; // 👈 1. අලුතින් හදපු පේජ් එක මෙතනට Import කලා
import Login from './Login';
import Register from './Register';
import CustomerDashboard from './CustomerDashboard';
import OrganizerDashboard from './OrganizerDashboard';
import AdminDashboard from './AdminDashboard';
import AllEvents from './AllEvents';
import EventDetails from './EventDetails';
import SeatSelection from './SeatSelection';
import MyBookings from './MyBookings';
import ViewTicket from './ViewTicket';
import TicketVerification from './TicketVerification';
import About from './About';
import Contact from './Contact';

function App() {
  return (
    <Router>
      <Routes>
        {/* 🏠 Default Route එක විදිහට ලොගින් එක වෙනුවට Landing Page එක දෙනවා */}
        <Route path="/" element={<LandingPage />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Login & Register Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        
        {/* Dashboard Routes */}
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Event Pages */}
        <Route path="/all-events" element={<AllEvents />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/select-seat/:id" element={<SeatSelection />} />

        {/* Booking Pages */}
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/view-ticket/:id" element={<ViewTicket />} />
        
        {/* 🎟️ Ticket Verification URL එක */}
        <Route path="/organizer/verify-tickets" element={<TicketVerification />} />

        {/* Redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" />} />
        
      </Routes>
    </Router>
  );
}

export default App;