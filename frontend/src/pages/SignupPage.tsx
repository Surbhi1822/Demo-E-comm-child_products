import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import '../styles/auth.css';

const SignupPage: React.FC = () => {
  const { signup, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(name, email, password);
      navigate('/');
    } catch (err) {
      setError('Signup failed');
    }
  };
  return (
    <div className="auth-page">
      <h2>Sign Up</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <input type="text" required placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="auth-error">{error}</div>}
        <button type="submit" className="primary-btn" disabled={loading}>Sign Up</button>
        {loading && <Loader />}
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};
export default SignupPage;
