import SectionTitle from '../SectionTitle/SectionTitle';
import { skills } from '../../data/skills';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="A practical toolkit focused on modern frontend development and product quality."
        />
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-pill">
              {skill.icon ? (
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="skill-icon"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <span className="skill-icon-fallback">{skill.name.charAt(0)}</span>
              )}
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
