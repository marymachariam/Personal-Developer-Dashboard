import React, { useState, useEffect } from 'react';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');

  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="animate-fade-in">
      <div
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: 'var(--text)',
          lineHeight: 1,
        }}
      >
        {hours}
        <span style={{ color: 'var(--accent)', animation: 'pulse 2s ease-in-out infinite' }}>:</span>
        {minutes}
        <span
          style={{
            fontSize: '0.4em',
            color: 'var(--text-muted)',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 400,
            marginLeft: '0.2em',
          }}
        >
          {seconds}
        </span>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{dateStr}</span>
        <span className="hidden sm:inline" style={{ color: 'var(--border)' }}>·</span>
        <span style={{ color: 'var(--accent)', fontSize: '0.82rem', fontFamily: 'JetBrains Mono, monospace' }}>
          {getGreeting()}
        </span>
      </div>
    </div>
  );
}
