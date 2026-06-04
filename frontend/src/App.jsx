import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Equipos from './components/Equipos';
import Jugadores from './components/Jugadores';
import TestConsole from './components/TestConsole';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: '🏠 Inicio' },
    { to: '/equipos', label: '⚽ Equipos' },
    { to: '/jugadores', label: '🏃 Jugadores' },
    { to: '/tests', label: '🧪 Calidad' },
  ];

  return (
    <Router>
      <div className="min-h-screen bg-fut-bg">
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-fut-surface/80 backdrop-blur-xl border-b border-fut-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-fut-accent to-emerald-400 rounded-xl flex items-center justify-center text-fut-bg font-black text-lg shadow-lg shadow-fut-accent/20">
                  FM
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-fut-accent to-emerald-300 bg-clip-text text-transparent">
                  FutManager
                </span>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map(link => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-fut-accent/10 text-fut-accent shadow-inner'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>

              {/* Mobile toggle */}
              <button
                className="md:hidden text-gray-400 hover:text-white p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-fut-border bg-fut-surface/95 backdrop-blur-xl animate-fade-in">
              <div className="px-4 py-3 space-y-1">
                {navLinks.map(link => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-fut-accent/10 text-fut-accent'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/equipos" element={<Equipos />} />
            <Route path="/jugadores" element={<Jugadores />} />
            <Route path="/tests" element={<TestConsole />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-fut-border py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
            FutManager © 2026 — Proyecto didáctico de gestión de fútbol
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
