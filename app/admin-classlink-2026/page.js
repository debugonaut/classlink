'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ADMIN_PASSWORD } from '@/lib/constants';
import { Lock, Trash2, CheckCircle, AlertTriangle, ExternalLink, RefreshCw } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ThemeToggle';

function formatTs(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwInput, setPwInput] = useState('');
  const [pwError, setPwError] = useState('');
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);

  function login() {
    if (pwInput === ADMIN_PASSWORD) { setAuthed(true); setPwError(''); }
    else setPwError('Incorrect password.');
  }

  async function fetchAll() {
    if (!supabase) return;
    setLoading(true);
    const now = new Date().toISOString();
    const { data } = await supabase
      .from('posted_links').select('*').gt('expires_at', now).order('created_at', { ascending: false });
    if (data) setLinks(data);
    setLoading(false);
  }

  useEffect(() => {
    if (authed) { fetchAll(); const t = setInterval(fetchAll, 10000); return () => clearInterval(t); }
  }, [authed]);

  async function deleteLink(id) {
    if (!supabase) return;
    await supabase.from('posted_links').delete().eq('id', id);
    setLinks(prev => prev.filter(l => l.id !== id));
  }

  if (!authed) {
    return (
      <main style={{ minHeight: '100vh', background: 'var(--bg-page)', display: 'flex', flexDirection: 'column' }}>
        <header className="page-header">
          <div style={{ maxWidth: 440, margin: '0 auto' }}>
            <div className="page-header-top">
              <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
              <ThemeToggle />
            </div>
            <div className="page-header-title">Admin Panel</div>
            <div className="page-header-sub">Restricted access</div>
          </div>
        </header>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
          <div className="card" style={{ width: '100%', maxWidth: '360px', padding: '32px 28px' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                <Lock size={36} color="var(--primary)" strokeWidth={1.5} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)' }}>Enter admin password to continue</div>
            </div>
            <label className="input-label">Password</label>
            <input
              className="input-field"
              type="password"
              value={pwInput}
              onChange={e => setPwInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && login()}
              placeholder="••••••••"
              autoFocus
              style={{ marginBottom: '12px' }}
            />
            {pwError && <p style={{ fontSize: '13px', fontWeight: 700, color: '#ef4444', marginBottom: '10px' }}>{pwError}</p>}
            <button className="btn-primary" onClick={login} style={{ width: '100%' }}>
              Unlock →
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <header className="page-header">
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="page-header-top">
            <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ThemeToggle />
              <button className="btn-ghost" onClick={() => setAuthed(false)} style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'transparent', color: '#fff' }}>
                Lock
              </button>
            </div>
          </div>
          <div className="page-header-title">Active Links</div>
          <div className="page-header-sub">Admin Panel · Auto-refreshes every 10s</div>
        </div>
      </header>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)' }}>{links.length} active link{links.length !== 1 ? 's' : ''}</div>
          <button className="btn-ghost" onClick={fetchAll} disabled={loading}>
            {loading ? <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} /> : <><RefreshCw size={13} /> Refresh</>}
          </button>
        </div>

        {!supabase && (
          <div style={{ padding: '14px 16px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '14px', marginBottom: '20px' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#d97706', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={14} /> <strong>Database not configured.</strong> Connect Supabase to see live data.
            </p>
          </div>
        )}

        {links.length === 0 && supabase && !loading && (
          <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              <CheckCircle size={48} color="var(--primary)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '4px' }}>All clear</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>No active meeting links right now.</div>
          </div>
        )}

        {links.length > 0 && (
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['Teacher', 'Subject', 'Div', 'Batches', 'Note', 'Posted', 'Expires', 'URL', ''].map(h => (
                      <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontWeight: 800, color: 'var(--text-label)', whiteSpace: 'nowrap', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {links.map(l => (
                    <tr key={l.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '14px 14px', whiteSpace: 'nowrap' }}>
                        <div style={{ fontWeight: 800, color: 'var(--text-primary)' }}>{l.teacher_name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>{l.teacher_code}</div>
                      </td>
                      <td style={{ padding: '14px', fontWeight: 700, color: 'var(--text-secondary)' }}>{l.subject_short}</td>
                      <td style={{ padding: '14px' }}><span className="badge badge-red">{l.division}</span></td>
                      <td style={{ padding: '14px', color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 600 }}>{(l.batches || []).join(', ')}</td>
                      <td style={{ padding: '14px', color: '#d97706', fontSize: '12px', fontWeight: 700, maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.note || '—'}</td>
                      <td style={{ padding: '14px', color: 'var(--text-muted)', whiteSpace: 'nowrap', fontWeight: 600 }}>{formatTs(l.created_at)}</td>
                      <td style={{ padding: '14px', color: 'var(--text-muted)', whiteSpace: 'nowrap', fontWeight: 600 }}>{formatTs(l.expires_at)}</td>
                      <td style={{ padding: '14px' }}>
                        <a href={l.meeting_url} target="_blank" rel="noopener noreferrer"
                          style={{ color: 'var(--primary)', fontSize: '12px', fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          Open <ExternalLink size={11} />
                        </a>
                      </td>
                      <td style={{ padding: '14px' }}>
                        <button className="btn-danger" onClick={() => deleteLink(l.id)}>
                          <Trash2 size={13} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
