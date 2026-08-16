import { ArrowRight, Download, User, Layers, Zap, Code2 } from 'lucide-react';
import { stats } from '../../data/portfolio';
import './Hero.css';

const statIcons = [User, Layers, Zap, Code2];

function Hero() {
  return (
    <section className="section hero-section">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Frontend Developer</p>
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-heading">
            <span className="hero-heading-name">Aravindth</span>
            <span className="hero-heading-surname">Prakash</span>
          </h1>
          <p className="hero-role">Frontend Developer</p>
          <p className="hero-subtitle">
            I build responsive, accessible, and high-performance web experiences with clean code and modern tools.
          </p>
          <div className="hero-cta-group">
            <a href="#projects" className="button button-primary">
              Explore Work <ArrowRight size={16} />
            </a>
            <a href="/resume.pdf" download="Aravindth_Resume.pdf" className="button button-secondary">
              Download Resume <Download size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero-stats-bar">
        <div className="container hero-stats-inner">
          {stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <div key={stat.label} className="hero-stat-item">
                <div className="hero-stat-icon">
                  <Icon size={18} color="var(--accent)" />
                </div>
                <div>
                  <p className="hero-stat-value">{stat.value}</p>
                  <p className="hero-stat-label">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hero;
