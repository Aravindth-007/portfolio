import { Code2 } from 'lucide-react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { experience } from '../../data/experience';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Experience"
          title="My professional journey"
          subtitle="A blend of product delivery, performance improvements, and reliable UI implementation."
        />
        <div className="exp-grid">
          {experience.map((job) => (
            <div key={job.role} className="card exp-card">
              <div className="exp-card-header">
                <div>
                  <h3 className="exp-role">{job.role}</h3>
                  <p className="exp-company">{job.company}</p>
                  <p className="exp-period">{job.period}</p>
                </div>
                <div className="exp-pill">
                  {job.logo ? (
                    <img src={job.logo} alt={`${job.company} logo`} className="exp-logo" />
                  ) : (
                    <Code2 size={14} />
                  )}
                </div>
              </div>
              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
