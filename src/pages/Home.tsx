import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="animate-fade-in">
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Welcome to the <span className="text-gradient">Divine App</span></h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Connecting you with ancient wisdom, auspicious timings, and eternal traditions in the modern world.
        </p>
        <Link to="/panchaang" className="btn-primary" style={{ display: 'inline-flex' }}>
          Explore Today's Panchaang <ArrowRight size={18} />
        </Link>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {[
          { title: 'Choghadiya', desc: 'Find the most auspicious time for your tasks.', link: '/choghadiya', icon: '⏳' },
          { title: 'Festivals', desc: 'Discover upcoming cultural events and rituals.', link: '/festivals', icon: '🪔' },
          { title: 'Knowledge', desc: 'Read ancient scriptures and spiritual texts.', link: '/knowledge', icon: '📜' }
        ].map((item, idx) => (
          <Link to={item.link} key={idx} className="glass-card" style={{ display: 'block' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
            <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
