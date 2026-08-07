import { contact } from '../data/portfolio';

export default function Contact() {
  return (
    <section
      id="contact"
      className="section"
      style={{
        background: 'var(--color-plum)',
        color: 'var(--color-heading-on-dark)',
        padding: '100px 56px 80px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            letterSpacing: '.1em',
            color: 'var(--color-dusty-pink-strong)',
            fontWeight: 700,
            marginBottom: 22,
          }}
        >
          06 · CONTACT
        </div>
        <h2
          className="contact-heading"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 48,
            margin: '0 0 20px',
            fontWeight: 600,
            maxWidth: 700,
            lineHeight: 1.1,
          }}
        >
          Let's build something worth bookmarking.
        </h2>
        <p style={{ fontSize: 16, color: 'var(--color-body-on-dark-muted)', maxWidth: 480, margin: '0 0 36px' }}>
          Open to senior frontend roles and interesting remote collaborations.
        </p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a
            href={`mailto:${contact.email}`}
            className="contact-email-btn"
            style={{
              background: 'var(--color-rose)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 14.5,
              padding: '16px 26px',
              borderRadius: 100,
              textDecoration: 'none',
            }}
          >
            ✉ {contact.email}
          </a>
          <a
            href={contact.phoneHref}
            className="contact-btn"
            style={{
              background: 'var(--color-plum-card)',
              color: 'var(--color-heading-on-dark)',
              fontWeight: 700,
              fontSize: 14.5,
              padding: '16px 26px',
              borderRadius: 100,
              textDecoration: 'none',
            }}
          >
            {contact.phone}
          </a>
          <a
            href={contact.linkedin}
            className="contact-btn"
            style={{
              background: 'var(--color-plum-card)',
              color: 'var(--color-heading-on-dark)',
              fontWeight: 700,
              fontSize: 14.5,
              padding: '16px 26px',
              borderRadius: 100,
              textDecoration: 'none',
            }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
