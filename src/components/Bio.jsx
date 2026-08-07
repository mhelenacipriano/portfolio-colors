import { languages } from '../data/portfolio';

export default function Bio() {
  return (
    <section
      id="bio"
      className="section"
      style={{
        padding: '110px 56px 90px',
        maxWidth: 'var(--max-width)',
        margin: '0 auto',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      <div
        className="bio-shape"
        style={{
          position: 'absolute',
          top: 100,
          right: 80,
          width: 70,
          height: 70,
          background: 'linear-gradient(135deg, var(--color-rose), var(--color-powder-blue-strong))',
          animation: 'bloom 4s ease-in-out infinite',
        }}
      />

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          letterSpacing: '.1em',
          color: 'var(--color-terracotta)',
          fontWeight: 700,
          marginBottom: 22,
        }}
      >
        01 · BIO
      </div>

      <h1
        className="hero-heading"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 66,
          lineHeight: 1.08,
          margin: '0 0 30px',
          fontWeight: 600,
          maxWidth: 820,
          color: 'var(--color-heading-on-light)',
        }}
      >
        Senior Frontend Developer, building things that hold up.
      </h1>

      <p
        style={{
          fontSize: 17,
          lineHeight: 1.75,
          color: 'var(--color-body-on-light)',
          maxWidth: 560,
          margin: '0 0 34px',
        }}
      >
        Shipping scalable React and TypeScript products for distributed teams. I design reusable
        components, wire up REST and GraphQL without drama, and write tests I actually trust. A
        stint on the backend (Go, Python, microservices) means I argue about API contracts from
        both sides of the fence.
      </p>

      <div className="lang-row" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', maxWidth: 560 }}>
        {languages.map((lang) => (
          <div
            key={lang.name}
            style={{
              flex: 1,
              minWidth: 150,
              padding: '16px 18px',
              background: lang.bg,
              borderRadius: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: '.06em',
                color: lang.labelColor,
                textTransform: 'uppercase',
                marginBottom: 5,
                fontWeight: 700,
              }}
            >
              {lang.name}
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: lang.valueColor }}>{lang.level}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
