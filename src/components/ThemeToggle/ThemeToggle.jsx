function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="button button-secondary"
      style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 1000, padding: '0.65rem 0.8rem' }}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
