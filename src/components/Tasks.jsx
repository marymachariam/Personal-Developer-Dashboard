import React, { useState } from 'react';
import { CheckSquare, Plus, Trash2, Check, Circle, Tag } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const PRIORITIES = {
  high: { label: 'High', color: '#f87171' },
  med: { label: 'Med', color: 'var(--accent-warm)' },
  low: { label: 'Low', color: 'var(--accent-blue)' },
};

export default function Tasks() {
  const [tasks, setTasks] = useLocalStorage('devdash-tasks', []);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('med');
  const [filter, setFilter] = useState('all');

  const add = () => {
    const text = input.trim();
    if (!text) return;
    setTasks(prev => [{ id: Date.now(), text, done: false, priority, createdAt: new Date().toISOString() }, ...prev]);
    setInput('');
  };

  const toggle = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTasks(prev => prev.filter(t => t.id !== id));
  const clearDone = () => setTasks(prev => prev.filter(t => !t.done));

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.15s' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <CheckSquare size={15} style={{ color: 'var(--accent-warm)' }} />
          <span className="section-label" style={{ margin: 0 }}>Tasks</span>
        </div>
        <div className="flex items-center gap-2">
          {doneCount > 0 && (
            <button className="btn" style={{ padding: '3px 8px', fontSize: '0.65rem' }} onClick={clearDone}>
              Clear done ({doneCount})
            </button>
          )}
          <span className="badge">{tasks.length - doneCount} left</span>
        </div>
      </div>

      {/* Add task */}
      <div className="space-y-2 mb-4">
        <div className="flex gap-2">
          <input
            className="input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()}
            placeholder="Add a task... (Enter)"
          />
          <button className="btn btn-primary" onClick={add} style={{ flexShrink: 0 }}>
            <Plus size={13} />
          </button>
        </div>
        <div className="flex gap-1">
          {Object.entries(PRIORITIES).map(([key, p]) => (
            <button
              key={key}
              className="badge cursor-pointer"
              style={{
                borderColor: priority === key ? p.color : undefined,
                color: priority === key ? p.color : undefined,
                background: priority === key ? `${p.color}18` : undefined,
              }}
              onClick={() => setPriority(key)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-1 mb-3">
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            className="badge cursor-pointer capitalize"
            style={{ borderColor: filter === f ? 'var(--accent)' : undefined, color: filter === f ? 'var(--accent)' : undefined }}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="text-xs text-center py-4" style={{ color: 'var(--text-muted)' }}>
            {filter === 'done' ? 'No completed tasks' : 'No tasks yet — add one above'}
          </p>
        ) : filtered.map(task => (
          <div
            key={task.id}
            className="flex items-center gap-2 p-2 rounded-lg group"
            style={{ background: 'var(--bg2)', opacity: task.done ? 0.55 : 1 }}
          >
            <button onClick={() => toggle(task.id)} className="flex-shrink-0">
              {task.done
                ? <Check size={14} style={{ color: 'var(--accent)' }} />
                : <Circle size={14} style={{ color: PRIORITIES[task.priority]?.color || 'var(--text-muted)' }} />
              }
            </button>
            <span
              className="flex-1 text-sm"
              style={{ color: 'var(--text)', textDecoration: task.done ? 'line-through' : 'none' }}
            >
              {task.text}
            </span>
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: PRIORITIES[task.priority]?.color || 'var(--border)' }}
            />
            <button
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => remove(task.id)}
              style={{ color: '#f87171' }}
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
