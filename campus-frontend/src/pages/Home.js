import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const featureCards = [
    {
      icon: '📍',
      title: 'Report Lost Items',
      description: 'Students can report missing items quickly.'
    },
    {
      icon: '✅',
      title: 'Report Found Items',
      description: 'Help others by reporting items you found.'
    },
    {
      icon: '🤖',
      title: 'Smart Matching',
      description: 'The system suggests possible matches between lost and found items.'
    },
    {
      icon: '🔒',
      title: 'Secure Communication',
      description: 'Users can contact each other safely.'
    }
  ];

  const steps = [
    '1️⃣ Report lost or found item',
    '2️⃣ System finds possible matches',
    '3️⃣ Connect with the other user',
    '4️⃣ Recover your belongings'
  ];

  const stats = [
    { icon: '📦', value: '1,200+', label: 'Items Reported' },
    { icon: '🎉', value: '860+', label: 'Items Recovered' },
    { icon: '👥', value: '3,500+', label: 'Active Users' },
    { icon: '🤝', value: '740+', label: 'Successful Matches' }
  ];

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc' }}>
      <section className="home-hero">
        <div className="home-hero-orb home-hero-orb-left"></div>
        <div className="home-hero-orb home-hero-orb-right"></div>
        <div className="home-container home-hero-grid">
          <div>
            <h1 className="home-hero-title">
              Find lost items faster.
              <br />
              Return found items easier.
            </h1>
            <p className="home-hero-subtitle">
              A campus platform where students can report, browse, and recover lost belongings quickly.
            </p>
            <div className="home-button-row">
              <Link to="/login" className="home-btn home-btn-primary">Login</Link>
              <Link to="/register" className="home-btn home-btn-secondary">Register</Link>
            </div>
          </div>

          <div className="home-illustration-card">
            <div className="home-illustration-badge">📱 Wallet • ID • Keys • Laptop</div>
            <div className="home-illustration-main">🧭</div>
            <p className="home-illustration-text">Lost & Found, simplified for campus communities.</p>
          </div>
        </div>
      </section>

      <section className="home-section" id="about">
        <div className="home-container">
          <h2 className="home-section-title">Key Features</h2>
          <div className="home-features-grid">
            {featureCards.map((feature) => (
              <article key={feature.title} className="home-feature-card">
                <div className="home-feature-icon">{feature.icon}</div>
                <h3 className="home-feature-title">{feature.title}</h3>
                <p className="home-feature-desc">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <h2 className="home-section-title">How It Works</h2>
          <div className="home-steps-grid">
            {steps.map((step) => (
              <div key={step} className="home-step-card">{step}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <h2 className="home-section-title">Platform Statistics</h2>
          <div className="home-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="home-stat-card">
                <div className="home-stat-icon">{stat.icon}</div>
                <div className="home-stat-value">{stat.value}</div>
                <div className="home-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="home-cta-block">
            <h2 className="home-cta-title">Lost something on campus?</h2>
            <p className="home-cta-subtitle">Report it now and let the community help you recover it.</p>
            <Link to="/login" className="home-btn home-btn-primary">Report Item</Link>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-container home-footer-grid">
          <div>
            <h3 className="home-footer-title">Campus Lost & Found</h3>
            <p className="home-footer-text">Helping students reconnect with their belongings.</p>
          </div>
          <div>
            <h4 className="home-footer-links-title">Quick Links</h4>
            <div className="home-footer-links">
              <Link to="/">Home</Link>
              <Link to="/login">Browse Items</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>
        </div>
        <div className="home-footer-copy">© {new Date().getFullYear()} Campus Lost & Found. All rights reserved.</div>
      </footer>

      <style>{`
        :root { --home-ease: cubic-bezier(.22,.61,.36,1); --home-fast: 180ms; --home-normal: 240ms; }
        .home-container { max-width: 1180px; margin: 0 auto; padding: 0 20px; }
        .home-section { padding: 40px 0 56px; position: relative; }
        .home-hero { padding: 62px 0 58px; position: relative; overflow: hidden; }
        .home-hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 34px; align-items: center; position: relative; z-index: 2; }
        .home-hero-title { font-size: 56px; line-height: 1.05; margin: 0 0 16px; color: #0f172a; letter-spacing: -1.4px; }
        .home-hero-subtitle { font-size: 18px; line-height: 1.6; margin: 0 0 26px; color: #64748b; max-width: 640px; }
        .home-hero-orb { position: absolute; border-radius: 999px; filter: blur(6px); opacity: 0.8; pointer-events: none; }
        .home-hero-orb-left { width: 340px; height: 340px; background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(37,99,235,0) 70%); left: -110px; top: -80px; }
        .home-hero-orb-right { width: 360px; height: 360px; background: radial-gradient(circle, rgba(59,130,246,0.14) 0%, rgba(59,130,246,0) 72%); right: -120px; top: -40px; }
        .home-button-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .home-btn { text-decoration: none; font-weight: 600; border-radius: 10px; padding: 12px 20px; transition: transform var(--home-normal) var(--home-ease), box-shadow var(--home-normal) var(--home-ease), background-color var(--home-fast) var(--home-ease), border-color var(--home-fast) var(--home-ease), color var(--home-fast) var(--home-ease); }
        .home-btn-primary { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #fff; box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25); }
        .home-btn-primary:hover { transform: translateY(-2px) scale(1.01); box-shadow: 0 14px 24px rgba(37, 99, 235, 0.28); }
        .home-btn-secondary { background: #fff; color: #2563eb; border: 1px solid #bfdbfe; }
        .home-btn-secondary:hover { background: #eff6ff; }
        .home-illustration-card { background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%); border: 1px solid #dbeafe; border-radius: 20px; box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08); padding: 24px; text-align: center; }
        .home-illustration-badge { display: inline-block; margin-bottom: 14px; font-size: 12px; color: #1d4ed8; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 999px; padding: 6px 10px; }
        .home-illustration-main { font-size: 82px; margin: 10px 0; }
        .home-illustration-text { font-size: 15px; color: #64748b; margin: 0; }
        .home-section-title { font-size: 32px; margin: 0 0 22px; color: #0f172a; letter-spacing: -0.4px; }
        .home-features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .home-feature-card { background: rgba(255,255,255,0.86); backdrop-filter: blur(8px); border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05); transition: transform var(--home-normal) var(--home-ease), box-shadow var(--home-normal) var(--home-ease), border-color var(--home-fast) var(--home-ease); }
        .home-feature-card:hover { transform: translateY(-5px); box-shadow: 0 18px 28px rgba(15, 23, 42, 0.08); border-color: #bfdbfe; }
        .home-feature-icon { font-size: 24px; margin-bottom: 10px; }
        .home-feature-title { margin: 0 0 8px; color: #1e293b; font-size: 18px; }
        .home-feature-desc { margin: 0; color: #64748b; font-size: 14px; line-height: 1.6; }
        .home-steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .home-step-card { background: #fff; border: 1px solid #dbeafe; border-radius: 12px; padding: 16px; color: #1e293b; font-size: 14px; font-weight: 500; box-shadow: 0 6px 14px rgba(15, 23, 42, 0.04); }
        .home-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .home-stat-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; text-align: center; box-shadow: 0 6px 14px rgba(15, 23, 42, 0.05); transition: transform var(--home-normal) var(--home-ease), box-shadow var(--home-normal) var(--home-ease); }
        .home-stat-card:hover { transform: translateY(-3px); box-shadow: 0 14px 24px rgba(15, 23, 42, 0.08); }
        .home-stat-icon { font-size: 24px; margin-bottom: 8px; }
        .home-stat-value { font-size: 28px; color: #0f172a; font-weight: 700; }
        .home-stat-label { color: #64748b; font-size: 14px; margin-top: 4px; }
        .home-cta-block { border-radius: 18px; border: 1px solid #bfdbfe; background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 60%, #eef2ff 100%); text-align: center; padding: 46px 24px; box-shadow: 0 12px 26px rgba(37, 99, 235, 0.10); }
        .home-cta-title { font-size: 38px; margin: 0 0 8px; color: #0f172a; }
        .home-cta-subtitle { font-size: 16px; color: #475569; margin: 0 0 20px; }
        .home-footer { border-top: 1px solid #e2e8f0; margin-top: 18px; padding: 34px 0 16px; background: #fff; }
        .home-footer-grid { display: grid; grid-template-columns: 1fr auto; gap: 24px; align-items: start; }
        .home-footer-title { margin: 0 0 8px; color: #1e293b; }
        .home-footer-text { margin: 0; color: #64748b; font-size: 14px; }
        .home-footer-links-title { margin: 0 0 8px; color: #1e293b; font-size: 14px; }
        .home-footer-links { display: grid; gap: 8px; }
        .home-footer-links a { color: #2563eb; text-decoration: none; font-size: 14px; }
        .home-footer-links a:hover { text-decoration: underline; }
        .home-footer-copy { text-align: center; margin-top: 18px; color: #64748b; font-size: 12px; }
        @media (max-width: 1024px) {
          .home-hero-title { font-size: 44px; }
          .home-hero-orb { opacity: 0.55; }
          .home-features-grid, .home-steps-grid, .home-stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .home-hero { padding-top: 36px; }
          .home-hero-grid, .home-footer-grid { grid-template-columns: 1fr; }
          .home-hero-title { font-size: 34px; }
          .home-section-title { font-size: 26px; }
          .home-cta-title { font-size: 30px; }
          .home-features-grid, .home-steps-grid, .home-stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Home;
