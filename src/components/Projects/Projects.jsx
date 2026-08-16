import { Code2, Github, ExternalLink } from 'lucide-react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { projects } from '../../data/projects';

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle eyebrow="Projects" title="Some things I've built" subtitle="Selected work that highlights product delivery, performance work, and accessible UI patterns." />
        <div className="grid-4" style={{ marginTop: '2rem' }}>
          {projects.map((project) => (
            <div key={project.title} className="card" style={{ overflow: 'hidden' }}>
              <div style={{ minHeight: '140px', background: 'linear-gradient(135deg, rgba(99,102,241,0.16), rgba(139,92,246,0.12))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Code2 size={28} color="var(--accent)" />
              </div>
              <div style={{ padding: '1rem' }}>
                <h3 style={{ margin: '0 0 0.5rem' }}>{project.title}</h3>
                <p style={{ margin: '0 0 0.8rem', color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{project.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.8rem' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill" style={{ fontSize: '0.75rem', padding: '0.35rem 0.6rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--muted)' }}>
                  <a href="https://github.com/Aravindth-007" target="_blank" rel="noreferrer"><Github size={16} /></a>
                  <ExternalLink size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
