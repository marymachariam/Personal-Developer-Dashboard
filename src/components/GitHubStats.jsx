import React, { useState, useEffect } from 'react';
import { Github, Star, GitFork, Book, RefreshCw, AlertCircle } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function GitHubStats() {
  const [username, setUsername] = useLocalStorage('devdash-github-user', '');
  const [inputVal, setInputVal] = useState(username);
  const [stats, setStats] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStats = async (user) => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${user}`),
        fetch(`https://api.github.com/users/${user}/repos?sort=stars&per_page=4`),
      ]);
      if (!userRes.ok) throw new Error('User not found');
      const userData = await userRes.json();
      const reposData = await reposRes.json();
      setStats(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
    } catch (e) {
      setError(e.message);
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (username) fetchStats(username);
  }, [username]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    setUsername(trimmed);
    fetchStats(trimmed);
  };

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.05s' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Github size={15} style={{ color: 'var(--accent)' }} />
          <span className="section-label" style={{ margin: 0 }}>GitHub Stats</span>
        </div>
        {username && (
          <button className="btn" style={{ padding: '3px 8px' }} onClick={() => fetchStats(username)} disabled={loading}>
            <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
          </button>
        )}
      </div>

      {!username ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Enter your GitHub username to load stats</p>
          <div className="flex gap-2">
            <input className="input" value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="octocat" />
            <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>Load</button>
          </div>
        </form>
      ) : error ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs" style={{ color: '#f87171' }}>
            <AlertCircle size={13} /> {error}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input className="input" value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="username" />
            <button type="submit" className="btn btn-primary">Retry</button>
          </form>
        </div>
      ) : loading ? (
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-8 rounded-lg animate-pulse" style={{ background: 'var(--bg2)' }} />
          ))}
        </div>
      ) : stats ? (
        <div className="space-y-4">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Repos', value: stats.public_repos },
              { label: 'Followers', value: stats.followers },
              { label: 'Following', value: stats.following },
            ].map(s => (
              <div key={s.label} className="text-center p-2 rounded-xl" style={{ background: 'var(--bg2)' }}>
                <div className="stat-num" style={{ fontSize: '1.25rem' }}>{s.value}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem' }}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>

          {/* Top repos */}
          {repos.length > 0 && (
            <div>
              <div className="section-label">Top Repos</div>
              <div className="space-y-2">
                {repos.map(r => (
                  <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg group hover:opacity-80 transition-opacity"
                    style={{ background: 'var(--bg2)', textDecoration: 'none' }}>
                    <div className="flex items-center gap-2 min-w-0">
                      <Book size={11} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span className="text-xs truncate" style={{ color: 'var(--text)' }}>{r.name}</span>
                      {r.language && <span className="badge hidden sm:inline">{r.language}</span>}
                    </div>
                    <div className="flex items-center gap-2 text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      <span className="flex items-center gap-1"><Star size={10} />{r.stargazers_count}</span>
                      <span className="flex items-center gap-1"><GitFork size={10} />{r.forks_count}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* GitHub contribution image */}
          <img
            src={`https://ghchart.rshah.org/059669/${username}`}
            alt="GitHub contributions"
            className="w-full rounded-lg opacity-80"
            style={{ filter: 'saturate(1.2)' }}
            onError={e => e.target.style.display = 'none'}
          />

          <button className="btn text-xs w-full justify-center" style={{ padding: '4px' }}
            onClick={() => { setUsername(''); setStats(null); setInputVal(''); }}>
            Change user
          </button>
        </div>
      ) : null}
    </div>
  );
}
