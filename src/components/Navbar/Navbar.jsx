import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '../../data/portfolio';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="container" style={{ paddingTop: '1rem' }}>
      <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontWeight: 700, fontSize: '1rem' }}>Aravindth</a>
        <nav style={{ display: 'flex', gap: '1.25rem' }} className="nav-links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} style={{ color: 'var(--muted)' }}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button button-primary">Download Resume</a>
        <button className="button button-secondary" onClick={() => setMenuOpen((prev) => !prev)} style={{ padding: '0.5rem' }}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {menuOpen && (
        <div className="card" style={{ marginTop: '0.75rem', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
