import { Routes, Route, NavLink } from 'react-router-dom';
import TodoPage from './pages/TodoPage';
import AboutPage from './pages/AboutPage';
import BlockchainBanner from './components/BlockchainBanner';
import { useTheme } from './context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app-wrapper ${theme}`}>
      <div className="container">
        <BlockchainBanner />
        
        <nav className="glass" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <NavLink to="/">Todo List</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>
          
          <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<TodoPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
