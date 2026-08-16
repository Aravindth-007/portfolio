import { Sparkles, Zap, Accessibility } from 'lucide-react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { aboutHighlights } from '../../data/portfolio';
import profilePic from '../../assets/images/profile-pic.png';
import './About.css';

function About() {
  const icons = [Sparkles, Zap, Accessibility];

  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="card about-profile-card">
          <img src={profilePic} alt="Profile" className="profile-pic" />
        </div>
        <div>
          <SectionTitle eyebrow="About Me" title="Building digital experiences that make an impact." subtitle="I'm a Frontend Developer with 2+ years of experience at Freshworks, building production-ready applications using React.js, Ember.js, and modern web technologies. I focus on writing clean, scalable code and creating accessible, fast, and user-friendly interfaces." />
          <div className="grid-3 about-highlights-grid">
            {aboutHighlights.map((item, index) => {
              const Icon = icons[index];
              return (
                <div key={item.title} className="card about-highlight-card">
                  <div className="about-highlight-icon">
                    <Icon size={18} color="var(--accent)" />
                  </div>
                  <h3 className="about-highlight-title">{item.title}</h3>
                  <p className="about-highlight-desc">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
