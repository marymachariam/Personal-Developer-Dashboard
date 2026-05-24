import React, { useState } from 'react';
import { Edit2, Check, MapPin, Link, Twitter, Github } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const DEFAULT_PROFILE = {
  name: 'Your Name',
  title: 'Full Stack Developer',
  location: 'Amsterdam, NL',
  bio: 'Building things on the internet. Open source enthusiast.',
  avatar: '',
  github: '',
  twitter: '',
  website: '',
};

export default function Profile() {
  const [profile, setProfile] = useLocalStorage('devdash-profile', DEFAULT_PROFILE);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  const save = () => {
    setProfile(draft);
    setEditing(false);
  };

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (editing) {
    return (
      <div className="card animate-fade-in">
        <div className="section-label">Edit Profile</div>
        <div className="space-y-3">
          <div>
            <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Avatar URL</label>
            <input className="input mt-1" value={draft.avatar} onChange={e => setDraft({ ...draft, avatar: e.target.value })} placeholder="https://..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Name</label>
              <input className="input mt-1" value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} />
            </div>
            <div>
              <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Title</label>
              <input className="input mt-1" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Location</label>
            <input className="input mt-1" value={draft.location} onChange={e => setDraft({ ...draft, location: e.target.value })} />
          </div>
          <div>
            <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Bio</label>
            <textarea className="input mt-1" rows={2} value={draft.bio} onChange={e => setDraft({ ...draft, bio: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs" style={{ color: 'var(--text-muted)' }}>GitHub</label>
              <input className="input mt-1" value={draft.github} onChange={e => setDraft({ ...draft, github: e.target.value })} placeholder="username" />
            </div>
            <div>
              <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Twitter</label>
              <input className="input mt-1" value={draft.twitter} onChange={e => setDraft({ ...draft, twitter: e.target.value })} placeholder="handle" />
            </div>
            <div>
              <label className="text-xs" style={{ color: 'var(--text-muted)' }}>Website</label>
              <input className="input mt-1" value={draft.website} onChange={e => setDraft({ ...draft, website: e.target.value })} placeholder="url" />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary" onClick={save}><Check size={13} /> Save</button>
            <button className="btn" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-hover animate-slide-up relative">
      <button
        className="absolute top-4 right-4 btn"
        style={{ padding: '4px 8px' }}
        onClick={() => { setDraft(profile); setEditing(true); }}
      >
        <Edit2 size={12} />
      </button>

      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0 overflow-hidden"
          style={{ background: 'var(--accent)', color: 'var(--bg)', fontFamily: 'Syne, sans-serif' }}
        >
          {profile.avatar
            ? <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
            : initials}
        </div>

        <div className="flex-1 min-w-0">
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text)' }}>{profile.name}</h2>
          <p className="text-sm" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem' }}>{profile.title}</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{profile.bio}</p>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            {profile.location && (
              <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={11} /> {profile.location}
              </span>
            )}
            {profile.github && (
              <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
                <Github size={11} /> {profile.github}
              </a>
            )}
            {profile.twitter && (
              <a href={`https://twitter.com/${profile.twitter}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
                <Twitter size={11} /> {profile.twitter}
              </a>
            )}
            {profile.website && (
              <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
                <Link size={11} /> website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
