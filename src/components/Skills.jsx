import { skillGroups } from '../data/portfolio';

export default function Skills() {
  return (
    <section
      id="skills"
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
        03 · SKILLS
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
        Tools of the trade
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: 'var(--label-col-width) 1fr',
              gap: 28,
              padding: '22px 24px',
              background: group.bg,
              borderRadius: 18,
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: '.06em',
                color: group.labelColor,
                textTransform: 'uppercase',
                paddingTop: 4,
                fontWeight: 700,
              }}
            >
              {group.label}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: '#fff',
                    padding: '7px 14px',
                    borderRadius: 100,
                    fontSize: 14,
                    fontWeight: 600,
                    color: group.tagColor,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
