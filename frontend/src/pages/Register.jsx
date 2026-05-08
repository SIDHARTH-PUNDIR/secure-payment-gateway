import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const s = {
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
    fontWeight: 700,
    fontSize: '1rem',
    color: '#F1F5F9',
    letterSpacing: '-0.01em',
  },
  heading: {
    fontWeight: 800,
    fontSize: '1.75rem',
    letterSpacing: '-0.03em',
    color: '#F1F5F9',
    marginBottom: '6px',
  },
  sub: {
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
  field: { marginBottom: '20px' },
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
  divider: {
    borderTop: '1px solid rgba(255,255,255,0.06)',
    margin: '28px 0 20px',
  },
  trustRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.78rem',
    color: '#475569',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  trustDot: {
    width: '5px',
    height: '5px',
    background: '#10B981',
    borderRadius: '50%',
    flexShrink: 0,
  },
  footer: {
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

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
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
      const response = await axios.post('http://localhost:5001/api/auth/register', formData);
      localStorage.setItem('token', response.data.token);
      setMessage({ text: 'Account created! Redirecting…', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      setMessage({
        text: error.response?.data?.error || 'Registration failed. Try again.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } } input:focus { border-color: rgba(59,130,246,0.5) !important; } button:hover { opacity: 0.85; } button:active { transform: scale(0.98); }`}</style>

      <div style={s.bg} aria-hidden="true" />
      <div style={s.glow} aria-hidden="true" />

      <div style={s.card}>
        <div style={s.logoRow}>
          <div style={s.logoIcon} aria-hidden="true">⬡</div>
          <span style={s.logoText}>SecurePay</span>
        </div>

        <h1 style={s.heading}>Create account</h1>
        <p style={s.sub}>Start processing payments in minutes.</p>

        {message.text && (
          <div style={message.type === 'success' ? s.alertSuccess : s.alertError}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={s.field}>
            <label style={s.label} htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Alex Johnson"
              onChange={handleChange}
              style={s.input}
              required
              autoComplete="name"
            />
          </div>

          <div style={s.field}>
            <label style={s.label} htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@company.com"
              onChange={handleChange}
              style={s.input}
              required
              autoComplete="email"
            />
          </div>

          <div style={s.field}>
            <label style={s.label} htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="At least 8 characters"
              onChange={handleChange}
              style={s.input}
              required
              autoComplete="new-password"
              minLength={8}
            />
          </div>

          <button type="submit" style={s.submitBtn} disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account →'}
          </button>
        </form>

        <div style={s.divider} />

        <div style={s.trustRow}>
          <div style={s.trustDot} />
          256-bit encryption · No credit card required
        </div>

        <div style={s.footer}>
          Already have an account?{' '}
          <Link to="/login" style={s.link}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}