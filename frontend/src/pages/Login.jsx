import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../App';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      setUser(res.data);
      navigate('/doctors');
    } catch (err) {
      alert('Invalid email or password');
    }
  };

  return (
    <div className="form-box">
      <h2>Patient / Admin Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group"><input type="email" placeholder="Email Address" required onChange={e => setEmail(e.target.value)} /></div>
        <div className="form-group"><input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} /></div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
      </form>
    </div>
  );
}
