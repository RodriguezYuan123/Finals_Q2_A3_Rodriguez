const AboutPage = () => {
  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h2>About Todo Management System</h2>
      <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
        This is a full-stack Phase 2 Finals_Q2 implementation utilizing React, Vite, ASP.NET Core API.
        It features a custom ThemeContext for dark-mode glassmorphism styling, a TodoContext for API sync, 
        and immutable state updates per requirements.
      </p>
      <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
        The backend API features a Bonus Challenge B Blockchain ledger, verifying hashes across every
        block to ensure data integrity.
      </p>
    </div>
  );
};

export default AboutPage;
