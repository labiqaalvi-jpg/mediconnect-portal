import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../App';

export default function MyAppointments({ user }) {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    const res = await axios.get(`${API_URL}/appointments`);
    setAppointments(res.data);
  };

  useEffect(() => { fetchAppointments(); }, []);

  const confirmStatus = async (id) => {
    await axios.put(`${API_URL}/appointments/${id}`, { status: 'Confirmed' }, {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    fetchAppointments();
  };

  const cancelAppointment = async (id) => {
    await axios.delete(`${API_URL}/appointments/${id}`, {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    fetchAppointments();
  };

  return (
    <div>
      <h1>Scheduled Appointments</h1>
      <div className="grid">
        {appointments.map(app => (
          <div className="card" key={app._id}>
            <span className={`badge ${app.status === 'Confirmed' ? 'status-confirmed' : 'status-pending'}`}>
              {app.status}
            </span>
            <h3>{app.doctorName}</h3>
            <p><strong>Patient:</strong> {app.patientName}</p>
            <p><strong>Date & Time:</strong> {app.appointmentDate} at {app.timeSlot}</p>
            <p><strong>Symptoms:</strong> {app.symptoms}</p>
            {user && (
              <div style={{ marginTop: '14px' }}>
                {app.status === 'Pending' && (
                  <button onClick={() => confirmStatus(app._id)} className="btn-success">Confirm</button>
                )}
                <button onClick={() => cancelAppointment(app._id)} className="btn-danger">Cancel</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
