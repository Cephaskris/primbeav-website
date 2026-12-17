import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RolloverButton, FRAMER_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Shop', to: '/shop' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(9, 9, 10, 0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      <div
        className="container"
        style={{
          height: 76,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand Mark */}
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
          }}
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo.svg"
            alt="Primebeav Creative Agency"
            style={{ height: 42, width: 'auto', display: 'block' }}
          />
        </Link>

        {/* Center Pill Nav (Desktop) */}
        <nav
          aria-label="Primary"
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 4,
            borderRadius: 12,
            border: '1px solid var(--border-hairline)',
            backgroundColor: 'rgba(17, 17, 19, 0.85)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                style={{
                  position: 'relative',
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  color: isActive ? '#09090a' : 'var(--text-secondary)',
                  transition: 'color 0.2s ease',
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 8,
                      backgroundColor: 'var(--brand-yellow)',
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="desktop-cta">
            <RolloverButton label="Start a Project" to="/contact" variant="light" />
          </div>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            style={{
              display: 'none',
              padding: '9px 14px',
              borderRadius: 10,
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--surface-card)',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: FRAMER_EASE }}
            style={{
              overflow: 'hidden',
              borderTop: '1px solid var(--border-hairline)',
              borderBottom: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--bg-obsidian)',
            }}
          >
            <div
              className="container"
              style={{
                paddingTop: 20,
                paddingBottom: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="type-h4"
                  style={{
                    padding: '8px 0',
                    color:
                      location.pathname === item.to
                        ? 'var(--text-white)'
                        : 'var(--text-muted)',
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ paddingTop: 8 }}>
                <RolloverButton
                  label="Start a Project"
                  to="/contact"
                  variant="light"
                  onClick={() => setMobileOpen(false)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
