import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../App';

export default function BookAppointment({ user }) {
  const [form, setForm] = useState({
    patientName: user?.name || '',
    patientPhone: '',
    doctorName: 'Dr. Ayesha Tariq',
    specialty: 'Cardiologist',
    appointmentDate: '',
    timeSlot: '11:00 AM',
    symptoms: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert('Please login first to book an appointment!');
    await axios.post(`${API_URL}/appointments`, form, {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    alert('Appointment booked successfully!');
    navigate('/appointments');
  };

  return (
    <div className="form-box">
      <h2>Book Clinic Appointment</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group"><input placeholder="Patient Full Name" value={form.patientName} required onChange={e => setForm({...form, patientName: e.target.value})} /></div>
        <div className="form-group"><input placeholder="Phone Number (e.g. 0300-1234567)" required onChange={e => setForm({...form, patientPhone: e.target.value})} /></div>
        <div className="form-group">
          <select onChange={e => setForm({...form, doctorName: e.target.value})}>
            <option value="Dr. Ayesha Tariq">Dr. Ayesha Tariq (Cardiologist)</option>
            <option value="Dr. Hamza Khalid">Dr. Hamza Khalid (Dermatologist)</option>
            <option value="Dr. Sara Mahmood">Dr. Sara Mahmood (Pediatrician)</option>
            <option value="Dr. Usman Ali">Dr. Usman Ali (Orthopedic Surgeon)</option>
          </select>
        </div>
        <div className="form-group"><input type="date" required onChange={e => setForm({...form, appointmentDate: e.target.value})} /></div>
        <div className="form-group">
          <select onChange={e => setForm({...form, timeSlot: e.target.value})}>
            <option value="11:00 AM">11:00 AM</option>
            <option value="01:00 PM">01:00 PM</option>
            <option value="04:00 PM">04:00 PM</option>
            <option value="07:00 PM">07:00 PM</option>
          </select>
        </div>
        <div className="form-group"><textarea rows="3" placeholder="Describe Symptoms" required onChange={e => setForm({...form, symptoms: e.target.value})} /></div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Confirm Booking</button>
      </form>
    </div>
  );
}
