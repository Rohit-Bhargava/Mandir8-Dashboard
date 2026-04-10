
const ChoghadiyaPage = () => {
  const periods = [
    { name: 'Amrit', type: 'good', time: '06:12 AM - 07:46 AM' },
    { name: 'Kaal', type: 'bad', time: '07:46 AM - 09:20 AM' },
    { name: 'Shubh', type: 'good', time: '09:20 AM - 10:54 AM' },
    { name: 'Rog', type: 'bad', time: '10:54 AM - 12:28 PM' },
    { name: 'Udveg', type: 'bad', time: '12:28 PM - 02:02 PM' },
    { name: 'Char', type: 'neutral', time: '02:02 PM - 03:36 PM' },
    { name: 'Labh', type: 'good', time: '03:36 PM - 05:10 PM' },
    { name: 'Amrit', type: 'good', time: '05:10 PM - 06:45 PM' }
  ];

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Daily <span className="text-gradient">Choghadiya</span></h2>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Day Choghadiya (Sunrise to Sunset)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          {periods.map((p, i) => (
            <div key={i} className="glass-card" style={{ 
              borderLeft: `4px solid ${p.type === 'good' ? '#4ade80' : p.type === 'bad' ? '#f87171' : '#facc15'}` 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>{p.name}</h4>
                <span style={{ fontSize: '0.875rem', opacity: 0.8, background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                  {p.type.charAt(0).toUpperCase() + p.type.slice(1)}
                </span>
              </div>
              <p style={{ margin: '0.5rem 0 0 0', color: 'var(--color-text-secondary)' }}>{p.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChoghadiyaPage;
