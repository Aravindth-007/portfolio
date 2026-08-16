import { Github, Linkedin, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '1.25rem 0', marginTop: '2rem' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <p style={{ margin: 0, fontWeight: 600 }}>Aravindth Prakash</p>
          <p style={{ margin: '0.2rem 0 0', color: 'var(--muted)', fontSize: '0.9rem' }}>Frontend Developer</p>
        </div>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>© 2026 Aravindth Prakash. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '0.9rem', color: 'var(--muted)' }}>
          <a href="https://github.com/Aravindth-007" target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a href="https://linkedin.com/in/aravindth-prakash-2b2a90282" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          <a href="mailto:kaviprakash594@gmail.com"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
