
const GalleryPage = () => {
  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Sacred <span className="text-gradient">Gallery</span></h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '1rem',
        gridAutoRows: '250px'
      }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="glass-panel" style={{ 
            overflow: 'hidden', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            background: `linear-gradient(45deg, rgba(26,10,10,0.8), rgba(255,107,53,0.2))`
          }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '2rem' }}>🕉️</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
