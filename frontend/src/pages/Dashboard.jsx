import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// ─── Design tokens ───────────────────────────────────────────────────────────
const t = {
  bg:        '#080C14',
  surface:   '#0E1420',
  surface2:  '#141B28',
  border:    'rgba(255,255,255,0.07)',
  borderHov: 'rgba(255,255,255,0.13)',
  accent:    '#3B82F6',
  accentDim: 'rgba(59,130,246,0.12)',
  green:     '#10B981',
  greenDim:  'rgba(16,185,129,0.1)',
  greenBdr:  'rgba(16,185,129,0.2)',
  textPri:   '#F1F5F9',
  textSec:   '#64748B',
  textMut:   '#334155',
  red:       '#F87171',
  redDim:    'rgba(239,68,68,0.08)',
  redBdr:    'rgba(239,68,68,0.2)',
  fontDisp:  "'Syne', sans-serif",
  fontMono:  "'DM Mono', monospace",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${t.bg}; font-family: ${t.fontDisp}; color: ${t.textPri}; }
  input[type=number]:focus { border-color: rgba(59,130,246,0.5) !important; outline: none; }
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes shimmer { 0%,100%{opacity:.35} 50%{opacity:.65} }
  .row-hover:hover { background: rgba(255,255,255,0.025) !important; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
`;

// ─── Sub-components ───────────────────────────────────────────────────────────
const StatCard = ({ label, value, mono }) => (
  <div style={{
    background: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: 12,
    padding: '20px 24px',
    flex: 1,
  }}>
    <div style={{ fontSize: '0.72rem', fontWeight: 600, color: t.textSec, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>{label}</div>
    <div style={{ fontFamily: mono ? t.fontMono : t.fontDisp, fontSize: '1.5rem', fontWeight: 500, color: t.textPri, letterSpacing: '-0.02em' }}>{value}</div>
  </div>
);

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const [secureData, setSecureData]   = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount]            = useState('');
  const [paymentStatus, setPaymentStatus] = useState({ text: '', type: '' });
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [loadingData, setLoadingData]  = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }

      try {
        const [userRes, historyRes] = await Promise.all([
          axios.get('http://localhost:5001/api/auth/protected-data', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get('http://localhost:5001/api/payments/history', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setSecureData(userRes.data);
        setTransactions(historyRes.data.transactions);
      } catch (err) {
        console.error(err);
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentStatus({ text: '', type: '' });
    setLoadingPayment(true);
    const token = localStorage.getItem('token');

    try {
      const response = await axios.post(
        'http://localhost:5001/api/payments/charge',
        { amount: parseFloat(amount), currency: 'USD' },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setPaymentStatus({ text: 'Payment successful', type: 'success' });
      setAmount('');
      setTransactions([response.data.transaction, ...transactions]);
      setTimeout(() => setPaymentStatus({ text: '', type: '' }), 3000);
    } catch (err) {
      setPaymentStatus({ text: err.response?.data?.error || 'Payment failed', type: 'error' });
    } finally {
      setLoadingPayment(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const totalVolume = transactions.reduce((sum, tx) => sum + parseFloat(tx.amount || 0), 0);

  return (
    <>
      <style>{css}</style>

      <div style={{ minHeight: '100vh', background: t.bg, padding: '0 0 64px' }}>

        {/* Top Nav */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 40px',
          borderBottom: `1px solid ${t.border}`,
          background: t.surface,
          position: 'sticky', top: 0, zIndex: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, background: t.accent, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'white' }}>⬡</div>
            <span style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.01em', color: t.textPri }}>SecurePay</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {secureData && (
              <span style={{ fontFamily: t.fontMono, fontSize: '0.75rem', color: t.textSec }}>
                ID: {secureData.userId}
              </span>
            )}
            <button
              onClick={handleLogout}
              style={{
                background: 'transparent', border: `1px solid ${t.border}`,
                borderRadius: 8, padding: '7px 18px',
                color: t.textSec, fontFamily: t.fontDisp, fontSize: '0.82rem',
                cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = t.borderHov; e.target.style.color = t.textPri; }}
              onMouseLeave={e => { e.target.style.borderColor = t.border; e.target.style.color = t.textSec; }}
            >
              Sign Out
            </button>
          </div>
        </nav>

        {/* Page body */}
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 32px 0', animation: 'fadeUp 0.5s ease both' }}>

          {/* Page title */}
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontWeight: 800, fontSize: '1.7rem', letterSpacing: '-0.03em', color: t.textPri, marginBottom: 4 }}>Dashboard</h1>
            <p style={{ fontSize: '0.85rem', color: t.textSec }}>Monitor transactions and process payments.</p>
          </div>

          {/* Stat Cards */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
            <StatCard label="Total Transactions" value={loadingData ? '—' : transactions.length} />
            <StatCard label="Total Volume" value={loadingData ? '—' : `$${totalVolume.toFixed(2)}`} mono />
            <StatCard label="Status" value={
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, background: t.green, borderRadius: '50%', display: 'inline-block', animation: 'shimmer 2s ease infinite' }} />
                Operational
              </span>
            } />
          </div>

          {/* Main grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 20, alignItems: 'start' }}>

            {/* ── Payment Terminal ── */}
            <div style={{
              background: t.surface, border: `1px solid ${t.border}`,
              borderRadius: 14, padding: '28px 28px 24px',
              borderTop: `2px solid ${t.accent}`,
            }}>
              <h2 style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.02em', color: t.textPri, marginBottom: 20 }}>
                Process Payment
              </h2>

              <form onSubmit={handlePayment}>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, color: t.textSec, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Amount (USD)
                </label>

                <div style={{ position: 'relative', marginBottom: 16 }}>
                  <span style={{
                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                    color: t.textSec, fontFamily: t.fontMono, fontSize: '0.9rem',
                  }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    required
                    style={{
                      width: '100%', background: t.surface2,
                      border: `1px solid ${t.border}`,
                      borderRadius: 10, padding: '12px 14px 12px 32px',
                      color: t.textPri, fontFamily: t.fontMono, fontSize: '0.95rem',
                      transition: 'border-color 0.2s',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loadingPayment}
                  style={{
                    width: '100%', background: t.accent,
                    border: 'none', borderRadius: 10,
                    padding: '12px', color: 'white',
                    fontFamily: t.fontDisp, fontSize: '0.9rem', fontWeight: 700,
                    cursor: loadingPayment ? 'not-allowed' : 'pointer',
                    opacity: loadingPayment ? 0.7 : 1,
                    transition: 'opacity 0.2s',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {loadingPayment ? 'Processing…' : 'Charge Account'}
                </button>
              </form>

              {paymentStatus.text && (
                <div style={{
                  marginTop: 16, padding: '10px 14px', borderRadius: 10,
                  fontSize: '0.82rem', fontWeight: 500,
                  background: paymentStatus.type === 'success' ? t.greenDim : t.redDim,
                  border: `1px solid ${paymentStatus.type === 'success' ? t.greenBdr : t.redBdr}`,
                  color: paymentStatus.type === 'success' ? '#34D399' : t.red,
                }}>
                  {paymentStatus.type === 'success' ? '✓' : '✕'} {paymentStatus.text}
                </div>
              )}

              {/* Trust hints */}
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${t.border}` }}>
                {['256-bit TLS encryption', 'PCI-DSS compliant', 'Instant settlement'].map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: '0.75rem', color: t.textSec }}>
                    <span style={{ color: t.green, fontSize: '0.65rem' }}>●</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Transaction Ledger ── */}
            <div style={{
              background: t.surface, border: `1px solid ${t.border}`,
              borderRadius: 14, overflow: 'hidden',
            }}>
              <div style={{ padding: '24px 28px 18px', borderBottom: `1px solid ${t.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.02em', color: t.textPri }}>Transaction Ledger</h2>
                <span style={{
                  fontFamily: t.fontMono, fontSize: '0.72rem',
                  background: t.accentDim, color: '#60A5FA',
                  padding: '3px 10px', borderRadius: 20,
                  border: '1px solid rgba(59,130,246,0.2)',
                }}>
                  {transactions.length} records
                </span>
              </div>

              {loadingData ? (
                <div style={{ padding: '60px 28px', textAlign: 'center', color: t.textSec, fontSize: '0.85rem', fontStyle: 'italic', animation: 'shimmer 1.5s ease infinite' }}>
                  Loading transactions…
                </div>
              ) : transactions.length === 0 ? (
                <div style={{ padding: '60px 28px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: 12, opacity: 0.3 }}>⬡</div>
                  <p style={{ color: t.textSec, fontSize: '0.85rem' }}>No transactions yet.</p>
                  <p style={{ color: t.textMut, fontSize: '0.78rem', marginTop: 4 }}>Process your first payment to get started.</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                      {['Date & Time', 'Amount', 'Status'].map((col) => (
                        <th key={col} style={{
                          padding: '12px 24px', textAlign: 'left',
                          fontSize: '0.68rem', fontWeight: 600, color: t.textSec,
                          letterSpacing: '0.08em', textTransform: 'uppercase',
                        }}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr
                        key={tx.id}
                        className="row-hover"
                        style={{ borderBottom: `1px solid ${t.border}`, transition: 'background 0.15s' }}
                      >
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ fontFamily: t.fontMono, fontSize: '0.82rem', color: t.textSec }}>
                            {new Date(tx.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <span style={{ color: t.textMut, fontFamily: t.fontMono, fontSize: '0.78rem', display: 'block', marginTop: 2 }}>
                            {new Date(tx.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ fontFamily: t.fontMono, fontWeight: 500, fontSize: '0.95rem', color: t.textPri }}>
                            ${parseFloat(tx.amount).toFixed(2)}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            background: t.greenDim, color: '#34D399',
                            border: `1px solid ${t.greenBdr}`,
                            padding: '4px 12px', borderRadius: 20,
                            fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.04em',
                          }}>
                            <span style={{ width: 5, height: 5, background: t.green, borderRadius: '50%' }} />
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}