import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from './MotionPrimitives';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="hairline-t" style={{ paddingTop: 64, paddingBottom: 32 }}>
      <div className="container">
        {/* Top 2 Quick Link Cards */}
        <Reveal>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
              marginBottom: 72,
            }}
          >
            <Link
              to="/work"
              className="hero-panel"
              style={{
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 180,
                gap: 28,
                transition: 'border-color 0.25s ease',
              }}
            >
              <span
                className="type-h2"
                style={{
                  fontSize: 'clamp(36px, 4vw, 60px)',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Work
              </span>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 16,
                }}
              >
                <p className="type-small" style={{ color: 'var(--text-body)', maxWidth: 260 }}>
                  AI-powered apps like AfiaPOS &amp; Relaxo, websites, automations, and ad campaigns.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  →
                </span>
              </div>
            </Link>

            <Link
              to="/contact"
              className="hero-panel"
              style={{
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 180,
                gap: 28,
                transition: 'border-color 0.25s ease',
              }}
            >
              <span
                className="type-h2"
                style={{
                  fontSize: 'clamp(36px, 4vw, 60px)',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Contact
              </span>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 16,
                }}
              >
                <p className="type-small" style={{ color: 'var(--text-body)', maxWidth: 260 }}>
                  Have a business challenge or project in mind? Tell us what you’re building.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  →
                </span>
              </div>
            </Link>
          </div>
        </Reveal>

        {/* Main Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            paddingBottom: 64,
          }}
          className="hairline-b"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <img
              src="/logo.svg"
              alt="Primebeav Creative Agency"
              style={{ height: 44, width: 'auto', alignSelf: 'flex-start', display: 'block' }}
            />
            <h4 className="type-h4">AI-Powered Creativity. Real Solutions.</h4>
            <p className="type-small" style={{ color: 'var(--text-body)', maxWidth: 300 }}>
              A creative agency using AI to build automations, apps, websites, digital
              design, content creation, and ad videography.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', marginBottom: 6 }}>
              Explore
            </span>
            {[
              { label: 'Work', to: '/work' },
              { label: 'Services', to: '/services' },
              { label: 'About', to: '/about' },
              { label: 'Shop', to: '/shop' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="type-small"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="type-mono" style={{ color: 'var(--text-muted)', marginBottom: 6 }}>
              Social
            </span>
            {[
              { label: 'Instagram', href: 'https://www.instagram.com/' },
              { label: 'Behance', href: 'https://www.behance.net/' },
              { label: 'Dribbble', href: 'https://dribbble.com/' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="type-small"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Contact
              </span>
              <h4 className="type-h4" style={{ marginTop: 8 }}>
                <a href="mailto:hello@primbeav.com">hello@primbeav.com</a>
              </h4>
            </div>

            <div style={{ marginTop: 8 }}>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Newsletter
              </span>
              <p
                className="type-small"
                style={{ color: 'var(--text-body)', marginTop: 6, marginBottom: 12 }}
              >
                Get occasional thoughts, projects, and creative inspiration.
              </p>
              {subscribed ? (
                <p className="type-small" style={{ color: 'var(--text-white)' }}>
                  Subscribed. Thank you!
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    style={{
                      flex: '1 1 180px',
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: '1px solid var(--border-hairline)',
                      backgroundColor: 'var(--surface-card)',
                      fontSize: 13,
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '10px 16px',
                      borderRadius: 10,
                      border: '1px solid var(--brand-yellow)',
                      backgroundColor: 'var(--brand-yellow)',
                      color: 'var(--bg-obsidian)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      cursor: 'pointer',
                    }}
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            padding: '24px 0',
          }}
        >
          <p className="type-small" style={{ color: 'var(--text-muted)' }}>
            © 2026 PRIMBEAV Studio. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link
              to="/privacy"
              className="type-small"
              style={{ color: 'var(--text-muted)' }}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="type-small"
              style={{ color: 'var(--text-muted)' }}
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

      </div>

      {/* Full-Width Edge-to-Edge Watermark Wordmark */}
      <div
        style={{
          width: '100%',
          paddingTop: 16,
          overflow: 'hidden',
          userSelect: 'none',
          lineHeight: 0,
        }}
      >
        <svg
          viewBox="0 0 1000 175"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        >
          <text
            x="500"
            y="162"
            textAnchor="middle"
            textLength="996"
            lengthAdjust="spacingAndGlyphs"
            fill="rgba(255, 255, 255, 0.06)"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '210px',
              letterSpacing: '-0.055em',
            }}
          >
            PRIMBEAV
          </text>
        </svg>
      </div>
    </footer>
  );
}
