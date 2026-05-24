import React, { useState } from 'react';
import { Bookmark, Plus, Trash2, ExternalLink, Tag } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CATEGORIES = ['Dev', 'Docs', 'Tools', 'Design', 'Other'];

const DEFAULT_BOOKMARKS = [
  { id: 1, title: 'MDN Web Docs', url: 'https://developer.mozilla.org', category: 'Docs' },
  { id: 2, title: 'React Docs', url: 'https://react.dev', category: 'Docs' },
  { id: 3, title: 'Tailwind CSS', url: 'https://tailwindcss.com', category: 'Dev' },
  { id: 4, title: 'GitHub', url: 'https://github.com', category: 'Dev' },
  { id: 5, title: 'Vercel', url: 'https://vercel.com', category: 'Tools' },
];

function getFavicon(url) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  } catch {
    return null;
  }
}

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage('devdash-bookmarks', DEFAULT_BOOKMARKS);
  const [adding, setAdding] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [form, setForm] = useState({ title: '', url: '', category: 'Dev' });

  const save = () => {
    if (!form.url.trim()) return;
    const url = form.url.startsWith('http') ? form.url : `https://${form.url}`;
    const title = form.title.trim() || url;
    setBookmarks(prev => [...prev, { id: Date.now(), title, url, category: form.category }]);
    setForm({ title: '', url: '', category: 'Dev' });
    setAdding(false);
  };

  const remove = (id) => setBookmarks(prev => prev.filter(b => b.id !== id));

  const categories = ['All', ...CATEGORIES];
  const filtered = activeCategory === 'All' ? bookmarks : bookmarks.filter(b => b.category === activeCategory);

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bookmark size={15} style={{ color: 'var(--accent-pink)' }} />
          <span className="section-label" style={{ margin: 0 }}>Bookmarks</span>
        </div>
        <button className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => setAdding(a => !a)}>
          <Plus size={12} /> Add
        </button>
      </div>

      {adding && (
        <div className="p-3 rounded-xl mb-3 space-y-2 animate-fade-in" style={{ background: 'var(--bg2)', border: '1px solid var(--border)' }}>
          <input className="input" value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} placeholder="https://..." onKeyDown={e => e.key === 'Enter' && save()} />
          <div className="flex gap-2">
            <input className="input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Title (optional)" />
            <select className="input" style={{ width: 'auto', flexShrink: 0 }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={save}>Save</button>
            <button className="btn" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-1 mb-3">
        {categories.map(c => (
          <button
            key={c}
            className="badge cursor-pointer"
            style={{ borderColor: activeCategory === c ? 'var(--accent-pink)' : undefined, color: activeCategory === c ? 'var(--accent-pink)' : undefined }}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="text-xs text-center py-4" style={{ color: 'var(--text-muted)' }}>No bookmarks here yet</p>
        ) : filtered.map(bm => (
          <div key={bm.id} className="flex items-center gap-2 p-2 rounded-lg group" style={{ background: 'var(--bg2)' }}>
            <img src={getFavicon(bm.url)} alt="" className="w-4 h-4 rounded flex-shrink-0" onError={e => e.target.style.display = 'none'} />
            <a
              href={bm.url}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-sm truncate hover:opacity-70"
              style={{ color: 'var(--text)', textDecoration: 'none' }}
            >
              {bm.title}
            </a>
            <span className="badge hidden sm:inline" style={{ flexShrink: 0 }}>{bm.category}</span>
            <a href={bm.url} target="_blank" rel="noreferrer" className="opacity-0 group-hover:opacity-60 transition-opacity" style={{ color: 'var(--text-muted)' }}>
              <ExternalLink size={11} />
            </a>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => remove(bm.id)} style={{ color: '#f87171' }}>
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
