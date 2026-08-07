import { navLinks } from '../data/portfolio';

export default function Nav({ menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <>
      <nav
        className="nav"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'var(--color-cream)',
          padding: '22px 56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          borderBottom: '1px solid var(--color-nav-border)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: '.01em',
            color: 'var(--color-heading-on-light-strong)',
          }}
        >
          Maria Helena
        </div>

        <div
          className="nav-links"
          style={{
            display: 'flex',
            gap: 26,
            alignItems: 'center',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '.03em',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{ color: 'var(--color-heading-on-light-strong)', textDecoration: 'none' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume_maria.pdf"
            download
            className="resume-btn"
            style={{
              marginLeft: 6,
              background: 'var(--color-rose)',
              color: '#fff',
              padding: '11px 20px',
              borderRadius: 100,
              textDecoration: 'none',
              letterSpacing: '.02em',
              fontWeight: 700,
            }}
          >
            Résumé
          </a>
        </div>

        <button
          className="hamburger"
          onClick={onToggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            background: 'var(--color-blush)',
            border: 'none',
            borderRadius: '50%',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: 5,
            padding: 0,
          }}
        >
          <span style={{ display: 'block', width: 16, height: 2, background: 'var(--color-heading-on-light-strong)', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 16, height: 2, background: 'var(--color-heading-on-light-strong)', borderRadius: 2 }} />
        </button>
      </nav>

      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        style={{
          flexDirection: 'column',
          padding: '8px 24px 20px',
          borderBottom: '1px solid var(--color-nav-border)',
          background: 'var(--color-cream)',
          fontSize: 14,
          fontWeight: 600,
          gap: 0,
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onCloseMenu}
            style={{
              color: 'var(--color-heading-on-light-strong)',
              textDecoration: 'none',
              padding: '14px 0',
              borderTop: '1px solid #f0e2da',
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/resume_maria.pdf"
          download
          style={{
            color: '#fff',
            background: 'var(--color-rose)',
            borderRadius: 100,
            textDecoration: 'none',
            padding: '14px 18px',
            marginTop: 14,
            textAlign: 'center',
            fontWeight: 700,
          }}
        >
          Résumé
        </a>
      </div>
    </>
  );
}
