import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <div className="hero">
        <span className="badge">TRUSTED HEALTHCARE PLATFORM</span>
        <h1 style={{ marginTop: '12px' }}>Book Your Doctor<br />Anytime, Anywhere</h1>
        <p>Connect with certified specialists, schedule clinic visits, and manage your medical appointments online.</p>
        <Link to="/doctors" className="btn-primary">Explore Specialists</Link>
      </div>

      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Why Choose MediConnect?</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="card">
          <h3>Verified Doctors</h3>
          <p>Consult experienced specialists across cardiology, dermatology, and general medicine.</p>
        </div>
        <div className="card">
          <h3>Instant Scheduling</h3>
          <p>Choose your preferred date and time slot without waiting in long clinic queues.</p>
        </div>
        <div className="card">
          <h3>Live Status Tracking</h3>
          <p>Track appointment confirmations and manage upcoming visits from your dashboard.</p>
        </div>
      </div>
    </div>
  );
}
