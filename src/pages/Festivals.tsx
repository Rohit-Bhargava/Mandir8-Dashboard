import { useState, useEffect } from 'react';
import { PanchaangAPI } from '../services/api';
import { Loader } from 'lucide-react';

const FestivalsPage = () => {
  const [festivals, setFestivals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PanchaangAPI.getUpcomingFestivals(10)
      .then(res => {
        if (Array.isArray(res)) setFestivals(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Loader className="animate-spin" size={48} color="var(--color-saffron)" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Upcoming <span className="text-gradient">Festivals</span></h2>
      {festivals.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-secondary)' }}>
           No upcoming festivals found in the sacred database.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {festivals.map((fest: any, i: number) => (
            <div key={i} className="glass-card">
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-gold)' }}>{fest.name}</h3>
              <p style={{ color: 'var(--color-saffron)', fontWeight: 'bold', marginBottom: '1rem' }}>
                {new Date(fest.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>{fest.description}</p>
              {fest.rituals && fest.rituals.length > 0 && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Key Rituals:</p>
                  <ul style={{ margin: '0.5rem 0 0 1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                    {fest.rituals.map((r: string, idx: number) => <li key={idx}>{r}</li>)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FestivalsPage;
