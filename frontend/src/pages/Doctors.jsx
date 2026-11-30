import React from 'react';
import { Link } from 'react-router-dom';

const DOCTORS_LIST = [
  { id: 1, name: 'Dr. Ayesha Tariq', specialty: 'Cardiologist', hospital: 'City Heart Clinic', fee: '2,500 PKR', timing: '10:00 AM - 02:00 PM' },
  { id: 2, name: 'Dr. Hamza Khalid', specialty: 'Dermatologist', hospital: 'SkinCare Medical Center', fee: '2,000 PKR', timing: '03:00 PM - 07:00 PM' },
  { id: 3, name: 'Dr. Sara Mahmood', specialty: 'Pediatrician', hospital: 'Children Care Hospital', fee: '1,800 PKR', timing: '11:00 AM - 04:00 PM' },
  { id: 4, name: 'Dr. Usman Ali', specialty: 'Orthopedic Surgeon', hospital: 'Metro General Hospital', fee: '3,000 PKR', timing: '05:00 PM - 09:00 PM' }
];

export default function Doctors() {
  return (
    <div>
      <h1>Available Specialist Doctors</h1>
      <div className="grid">
        {DOCTORS_LIST.map(doc => (
          <div className="card" key={doc.id}>
            <span className="badge">{doc.specialty}</span>
            <h3>{doc.name}</h3>
            <p><strong>Hospital:</strong> {doc.hospital}</p>
            <p><strong>Consultation Fee:</strong> {doc.fee}</p>
            <p><strong>Timings:</strong> {doc.timing}</p>
            <div style={{ marginTop: '16px' }}>
              <Link to="/book" className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                Book Appointment
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
