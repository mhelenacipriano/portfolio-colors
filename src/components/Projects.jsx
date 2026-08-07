import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section
      id="projects"
      className="section"
      style={{ padding: '90px 56px', boxSizing: 'border-box', background: 'var(--color-peach)' }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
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
          04 · PROJECTS
        </div>
        <h2
          className="section-heading"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 40,
            margin: '0 0 8px',
            fontWeight: 600,
            color: 'var(--color-heading-on-light)',
          }}
        >
          Things I've shipped
        </h2>
        <p style={{ fontSize: 13.5, color: '#a3897e', margin: '0 0 40px', fontWeight: 600 }}>
          Placeholders — swap in your real project names, screenshots and links.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {projects.map((project) => (
            <a
              key={project.num}
              href={project.link}
              className="project-card"
              style={{
                textDecoration: 'none',
                color: 'var(--color-heading-on-light)',
                background: project.bg,
                borderRadius: 22,
                display: 'flex',
                flexDirection: 'column',
                padding: 30,
                boxShadow: '0 2px 0 rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: project.accent,
                  marginBottom: 16,
                  fontWeight: 700,
                }}
              >
                {project.num}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 10 }}>
                {project.name}
              </div>
              <div style={{ fontSize: 14, color: 'var(--color-body-on-light)', lineHeight: 1.65, marginBottom: 18, flex: 1 }}>
                {project.desc}
              </div>
              <div style={{ fontSize: 12, letterSpacing: '.04em', fontWeight: 700, color: project.accent }}>
                {project.tech} →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
