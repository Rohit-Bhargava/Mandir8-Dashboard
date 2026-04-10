import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Home, Calendar, BookOpen, Image as ImageIcon, Flame } from 'lucide-react';

import HomePage from './pages/Home';
import PanchaangPage from './pages/Panchaang';
import ChoghadiyaPage from './pages/Choghadiya';
import FestivalsPage from './pages/Festivals';
import GalleryPage from './pages/Gallery';
import KnowledgePage from './pages/Knowledge';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '2rem' }}>🕉️</span>
            <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Mandir App</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Home size={18} /> Home
            </NavLink>
            <NavLink to="/panchaang" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Calendar size={18} /> Panchaang
            </NavLink>
            <NavLink to="/choghadiya" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Flame size={18} /> Choghadiya
            </NavLink>
            <NavLink to="/festivals" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Calendar size={18} /> Festivals
            </NavLink>
            <NavLink to="/gallery" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <ImageIcon size={18} /> Gallery
            </NavLink>
            <NavLink to="/knowledge" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <BookOpen size={18} /> Knowledge
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="page-content container animate-fade-in">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/panchaang" element={<PanchaangPage />} />
          <Route path="/choghadiya" element={<ChoghadiyaPage />} />
          <Route path="/festivals" element={<FestivalsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/knowledge" element={<KnowledgePage />} />
        </Routes>
      </main>

      <footer style={{ marginTop: 'auto', padding: '2rem 0', background: 'rgba(26, 10, 10, 0.9)', borderTop: '1px solid var(--color-glass-border)' }}>
        <div className="container" style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
          <p>© {new Date().getFullYear()} Mandir App. All authentic traditions preserved.</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;
