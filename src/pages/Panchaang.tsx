import { useState, useEffect } from 'react';
import { CalendarDays, Loader } from 'lucide-react';
import { PanchaangAPI } from '../services/api';

const PanchaangPage = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    PanchaangAPI.getToday()
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Could not connect to the sacred database. Ensure your backend and MongoDB are running.');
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

  if (error || !data) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h2 style={{ color: '#f87171' }}>Connection Error</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '1rem' }}>{error}</p>
        
        {/* Mock Fallback view for demo purposes if backend isn't running */}
        <div style={{ marginTop: '3rem', opacity: 0.5, pointerEvents: 'none' }}>
           <h3>Placeholder View</h3>
           <p>Chaitra Shukla Pratipada</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>Today's <span className="text-gradient">Panchaang</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <CalendarDays size={32} color="var(--color-saffron)" />
            <div>
              <h3 style={{ margin: 0 }}>{data.hinduDate?.month} {data.hinduDate?.paksha} Paksha</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>{data.hinduDate?.tithi?.name}</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Sunrise</span>
              <span style={{ color: 'var(--color-gold)' }}>{data.celestial?.sunrise || '--'}</span>
            </div>
            <div className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Sunset</span>
              <span style={{ color: 'var(--color-saffron)' }}>{data.celestial?.sunset || '--'}</span>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>Detailed Alignment</h3>
            {data.nakshatra && <p>Nakshatra: {data.nakshatra.name} (Until {data.nakshatra.endTime || '--'})</p>}
            {data.yoga && <p>Yoga: {data.yoga.name} (Until {data.yoga.endTime || '--'})</p>}
            {data.karana && <p>Karana: {data.karana.name}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanchaangPage;
