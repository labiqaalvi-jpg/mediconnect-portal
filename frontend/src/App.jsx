import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import BookAppointment from './pages/BookAppointment';
import MyAppointments from './pages/MyAppointments';
import Login from './pages/Login';
import Register from './pages/Register';

export const API_URL = 'http://localhost:5000/api'; // Deploy ke baad apna Vercel backend URL lagayein

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo">MediConnect</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/doctors">Find Doctors</Link>
          <Link to="/book">Book Appointment</Link>
          <Link to="/appointments">Appointments</Link>
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={handleLogout} className="nav-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book" element={<BookAppointment user={user} />} />
          <Route path="/appointments" element={<MyAppointments user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
        </Routes>
      </div>

      <footer className="footer">
        © 2026 MediConnect Healthcare Portal. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;
