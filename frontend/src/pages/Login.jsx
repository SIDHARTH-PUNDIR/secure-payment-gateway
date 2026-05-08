import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const styles = {
  page: {
    minHeight: '100vh',
    background: '#080C14',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    fontFamily: "'Syne', sans-serif",
    position: 'relative',
  },
  bg: {
    position: 'fixed',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)
    `,
    backgroundSize: '80px 80px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glow: {
    position: 'fixed',
    top: '-200px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '700px',
    height: '500px',
    background: 'radial-gradient(ellipse, rgba(59,130,246,0.1) 0%, transparent 65%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  card: {
    position: 'relative',
    zIndex: 1,
    background: '#0E1420',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px',
    padding: '48px 44px',
    width: '100%',
    maxWidth: '420px',
    animation: 'fadeUp 0.5s ease both',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '36px',
  },
  logoIcon: {
    width: '30px',
    height: '30px',
    background: '#3B82F6',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.85rem',
    color: 'white',
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: '1rem',
    color: '#F1F5F9',
    letterSpacing: '-0.01em',
  },
  heading: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: '1.75rem',
    letterSpacing: '-0.03em',
    color: '#F1F5F9',
    marginBottom: '6px',
  },
  subHeading: {
    color: '#64748B',
    fontSize: '0.88rem',
    marginBottom: '32px',
    lineHeight: 1.5,
  },
  label: {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#94A3B8',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    background: '#141B28',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#F1F5F9',
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  },
  fieldGroup: { marginBottom: '20px' },
  submitBtn: {
    width: '100%',
    background: '#3B82F6',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    color: 'white',
    fontFamily: "'Syne', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'opacity 0.2s',
    letterSpacing: '-0.01em',
  },
  alertSuccess: {
    background: 'rgba(16,185,129,0.1)',
    border: '1px solid rgba(16,185,129,0.2)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#34D399',
    fontSize: '0.85rem',
    marginBottom: '20px',
  },
  alertError: {
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid rgba(239,68,68,0.2)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#F87171',
    fontSize: '0.85rem',
    marginBottom: '20px',
  },
  footer: {
    marginTop: '28px',
    textAlign: 'center',
    fontSize: '0.84rem',
    color: '#475569',
  },
  link: {
    color: '#60A5FA',
    textDecoration: 'none',
    fontWeight: 600,
  },
};

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5001/api/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      setMessage({ text: 'Login successful! Redirecting…', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error) {
      setMessage({
        text: error.response?.data?.error || 'Login failed. Please try again.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } } input:focus { border-color: rgba(59,130,246,0.5) !important; } button:hover { opacity: 0.85; } button:active { transform: scale(0.98); }`}</style>

      <div style={styles.bg} aria-hidden="true" />
      <div style={styles.glow} aria-hidden="true" />

      <div style={styles.card}>
        <div style={styles.logoRow}>
          <div style={styles.logoIcon} aria-hidden="true">⬡</div>
          <span style={styles.logoText}>SecurePay</span>
        </div>

        <h1 style={styles.heading}>Welcome back</h1>
        <p style={styles.subHeading}>Sign in to your account to continue.</p>

        {message.text && (
          <div style={message.type === 'success' ? styles.alertSuccess : styles.alertError}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@company.com"
              onChange={handleChange}
              style={styles.input}
              required
              autoComplete="email"
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              style={styles.input}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>

        <div style={styles.footer}>
          Don't have an account?{' '}
          <Link to="/register" style={styles.link}>Create one</Link>
        </div>
      </div>
    </div>
  );
}