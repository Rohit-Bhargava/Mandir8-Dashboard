
const KnowledgePage = () => {
  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Ancient <span className="text-gradient">Knowledge</span></h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {[
          { title: 'The Bhagavad Gita', desc: 'The song of God. The eternal message of spiritual wisdom from ancient India.' },
          { title: 'The Ramayana', desc: 'The epic tale of duty, dharma, and devotion featuring Lord Rama.' },
          { title: 'The Upanishads', desc: 'Philosophical texts that form the theoretical basis for the Hindu religion.' },
          { title: 'The Vedas', desc: 'The large body of religious texts originating in ancient India.' }
        ].map((book, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-saffron)' }}>{book.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', flex: 1 }}>{book.desc}</p>
            <button className="btn-primary" style={{ width: '100%' }}>Read Summary</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KnowledgePage;
