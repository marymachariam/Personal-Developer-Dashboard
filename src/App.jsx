import React from 'react';
import { Sun, Moon, Terminal } from 'lucide-react';
import { useDarkMode } from './hooks/useDarkMode';

import Clock from './components/Clock';
import Profile from './components/Profile';
import GitHubStats from './components/GitHubStats';
import Weather from './components/Weather';
import Tasks from './components/Tasks';
import Bookmarks from './components/Bookmarks';
import QuickNotes from './components/QuickNotes';

export default function App() {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingBottom: '3rem' }}>
      {/* Subtle grid background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      />

      {/* Accent glow */}
      <div
        style={{
          position: 'fixed',
          top: '-20%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: darkMode
            ? 'radial-gradient(circle, rgba(110,231,183,0.04) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(5,150,105,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="relative" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>
        {/* Header */}
        <header
          className="flex items-center justify-between"
          style={{ padding: '1.5rem 0 2rem', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--accent)' }}
            >
              <Terminal size={15} style={{ color: 'var(--bg)' }} />
            </div>
            <span
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                fontSize: '1.05rem',
                color: 'var(--text)',
                letterSpacing: '-0.02em',
              }}
            >
              DevDash
            </span>
          </div>

          <Clock />

          <button
            onClick={() => setDarkMode(d => !d)}
            className="btn"
            style={{ padding: '8px 12px' }}
            title="Toggle dark/light mode"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            <span className="hidden sm:inline text-xs">{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </header>

        {/* Dashboard grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1rem',
            alignItems: 'start',
          }}
        >
          {/* Left column — profile + github */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Profile />
            <GitHubStats />
          </div>

          {/* Middle column — tasks + notes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Tasks />
            <QuickNotes />
          </div>

          {/* Right column — weather + bookmarks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Weather />
            <Bookmarks />
          </div>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.08em' }}>
            DEVDASH · BUILT WITH REACT + TAILWIND · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
}
