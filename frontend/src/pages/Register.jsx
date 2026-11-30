import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../App';

export default function Register({ setUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/register`, { name, email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);
      navigate('/doctors');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <div className="form-box">
      <h2>Create Patient Account</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group"><input placeholder="Full Name" required onChange={e => setName(e.target.value)} /></div>
        <div className="form-group"><input type="email" placeholder="Email Address" required onChange={e => setEmail(e.target.value)} /></div>
        <div className="form-group"><input type="password" placeholder="Password (min 6 chars)" required onChange={e => setPassword(e.target.value)} /></div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Register</button>
      </form>
    </div>
  );
}
