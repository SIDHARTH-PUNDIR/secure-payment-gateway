import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className={styles.root}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow1} aria-hidden="true" />
      <div className={styles.glow2} aria-hidden="true" />

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">⬡</span>
          <span>SecurePay</span>
        </div>
        <div className={styles.navActions}>
          <button className={styles.btnGhost} onClick={() => navigate('/login')}>Log In</button>
          <button className={styles.btnPrimary} onClick={() => navigate('/register')}>Get Started</button>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.tag}>
          <span className={styles.dot} />
          Secure · Fast · Reliable
        </div>

        <h1 className={styles.heading}>
          Payments that<br />
          <span className={styles.gradient}>move with you</span>
        </h1>

        <p className={styles.sub}>
          A modern payment gateway built for developers and businesses.
          Process transactions with bank-grade security and real-time analytics.
        </p>

        <div className={styles.actions}>
          <button className={styles.ctaBtn} onClick={() => navigate('/register')}>
            Create Account
            <span aria-hidden="true">→</span>
          </button>
          <button className={styles.btnOutline} onClick={() => navigate('/login')}>
            Sign In
          </button>
        </div>

        <div className={styles.stats} role="list" aria-label="Platform stats">
          {[
            { val: '99.9%', label: 'Uptime' },
            { val: '<100ms', label: 'Latency' },
            { val: '256-bit', label: 'Encryption' },
          ].map((s) => (
            <div key={s.label} className={styles.stat} role="listitem">
              <div className={styles.statVal}>{s.val}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}