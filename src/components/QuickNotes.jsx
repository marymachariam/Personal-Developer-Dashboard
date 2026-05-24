import React from 'react';
import { FileText } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function QuickNotes() {
  const [notes, setNotes] = useLocalStorage('devdash-notes', '');

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.25s' }}>
      <div className="flex items-center gap-2 mb-3">
        <FileText size={15} style={{ color: 'var(--accent-warm)' }} />
        <span className="section-label" style={{ margin: 0 }}>Quick Notes</span>
        <span className="badge ml-auto">{notes.length} chars</span>
      </div>
      <textarea
        className="input"
        style={{ resize: 'none', minHeight: '140px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', lineHeight: 1.6 }}
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="// scratch pad — autosaved
const idea = 'your next big thing';"
      />
    </div>
  );
}
