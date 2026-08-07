import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section"
      style={{
        background: 'var(--color-plum)',
        color: 'var(--color-heading-on-dark)',
        padding: '90px 56px',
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
          02 · EXPERIENCE
        </div>
        <h2
          className="section-heading"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 40, margin: '0 0 44px', fontWeight: 600 }}
        >
          Where I've been useful
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {experience.map((job) => (
            <div
              key={job.role}
              className="two-col"
              style={{
                display: 'grid',
                gridTemplateColumns: 'var(--label-col-width) 1fr',
                gap: 28,
                padding: 26,
                background: 'var(--color-plum-card)',
                borderRadius: 20,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#c9a8bd', paddingTop: 2 }}>
                {job.date}
              </div>
              <div>
                <div style={{ fontSize: 19, fontWeight: 700 }}>
                  {job.role}{' '}
                  {job.note && (
                    <span style={{ fontWeight: 400, color: 'var(--color-body-on-dark-muted)', fontSize: 14 }}>
                      {job.note}
                    </span>
                  )}
                </div>
                <ul
                  style={{
                    margin: '12px 0 0',
                    paddingLeft: 18,
                    color: 'var(--color-body-on-dark)',
                    fontSize: 14.5,
                    lineHeight: 1.8,
                  }}
                >
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
