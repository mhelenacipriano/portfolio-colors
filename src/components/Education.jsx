import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      style={{
        padding: '90px 56px',
        maxWidth: 'var(--max-width)',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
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
        05 · EDUCATION
      </div>
      <h2
        className="section-heading"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 40,
          margin: '0 0 38px',
          fontWeight: 600,
          color: 'var(--color-heading-on-light)',
        }}
      >
        Paper trail
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {education.map((item) => (
          <div
            key={item.num}
            className="two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'var(--label-col-width) 1fr',
              gap: 28,
              padding: 24,
              background: item.bg,
              borderRadius: 18,
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: 26, fontFamily: 'var(--font-serif)', fontWeight: 600, color: item.numColor }}>
              {item.num}
            </div>
            <div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: 'var(--color-heading-on-light)' }}>
                {item.degree}{' '}
                {item.note && (
                  <span style={{ fontWeight: 400, color: item.institutionColor, fontSize: 14 }}>{item.note}</span>
                )}
              </div>
              <div style={{ fontSize: 14, color: item.institutionColor, marginTop: 4 }}>{item.institution}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
