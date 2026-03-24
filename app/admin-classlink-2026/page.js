'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ADMIN_PASSWORD } from '@/lib/constants';
import { Lock, Trash2, CheckCircle, AlertTriangle, ExternalLink, RefreshCw } from 'lucide-react';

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
      .from('posted_links')
      .select('*')
      .gt('expires_at', now)
      .order('created_at', { ascending: false });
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
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
        <div className="card" style={{ width: '100%', maxWidth: '360px', padding: '32px 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}><Lock size={32} color="#475569" strokeWidth={1.5} /></div>
            <h1 style={{ fontSize: '20px', fontWeight: 700 }}>Admin Panel</h1>
            <p style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>ClassLink · MIT AOE</p>
          </div>
          <label className="input-label">Admin Password</label>
          <input
            className="input-field"
            type="password"
            value={pwInput}
            onChange={e => setPwInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            placeholder="Enter password"
            autoFocus
            style={{ marginBottom: '12px' }}
          />
          {pwError && <p style={{ fontSize: '13px', color: '#f87171', marginBottom: '10px' }}>{pwError}</p>}
          <button className="btn-primary" onClick={login} style={{ width: '100%' }}>
            Unlock →
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(8,13,26,0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 16px',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Class<span style={{ color: '#3b82f6' }}>Link</span>
            </span>
            <span className="badge badge-red" style={{ fontSize: '11px' }}>ADMIN</span>
          </div>
          <button className="btn-ghost" onClick={() => setAuthed(false)}>Lock</button>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 16px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 800 }}>Active Meeting Links</h1>
            <p style={{ fontSize: '13px', color: '#475569', marginTop: '2px' }}>Auto-refreshes every 10 seconds</p>
          </div>
          <button className="btn-ghost" onClick={fetchAll} disabled={loading}>
            {loading ? <span className="spinner" /> : <><RefreshCw size={14} /> Refresh</>}
          </button>
        </div>

        {!supabase && (
          <div style={{ padding: '14px 16px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '12px', marginBottom: '20px' }}>
            <p style={{ fontSize: '13px', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px' }}><AlertTriangle size={14} /><strong>Database not configured.</strong> Connect Supabase to see live data.</p>
          </div>
        )}

        {links.length === 0 && supabase && !loading && (
          <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}><CheckCircle size={48} color="#10b981" strokeWidth={1.5} /></div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#f0f4ff', marginBottom: '4px' }}>All clear</div>
            <div style={{ fontSize: '14px', color: '#475569' }}>No active meeting links right now.</div>
          </div>
        )}

        {links.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Teacher', 'Subject', 'Div', 'Batches', 'Note', 'Posted', 'Expires', 'URL', ''].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600, color: '#475569', whiteSpace: 'nowrap', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {links.map(l => (
                  <tr key={l.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '12px 12px', fontWeight: 600, color: '#f0f4ff', whiteSpace: 'nowrap' }}>
                      <div>{l.teacher_name}</div>
                      <div style={{ fontSize: '11px', color: '#475569', fontWeight: 400 }}>{l.teacher_code}</div>
                    </td>
                    <td style={{ padding: '12px', color: '#94a3b8' }}>{l.subject_short}</td>
                    <td style={{ padding: '12px' }}><span className="badge badge-blue">{l.division}</span></td>
                    <td style={{ padding: '12px', color: '#94a3b8', fontSize: '12px' }}>
                      {(l.batches || []).join(', ')}
                    </td>
                    <td style={{ padding: '12px', color: '#fbbf24', fontSize: '12px', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {l.note || '—'}
                    </td>
                    <td style={{ padding: '12px', color: '#64748b', whiteSpace: 'nowrap' }}>{formatTs(l.created_at)}</td>
                    <td style={{ padding: '12px', color: '#64748b', whiteSpace: 'nowrap' }}>{formatTs(l.expires_at)}</td>
                    <td style={{ padding: '12px', maxWidth: '180px' }}>
                       <a href={l.meeting_url} target="_blank" rel="noopener noreferrer"
                         style={{ color: '#3b82f6', fontSize: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                         Open <ExternalLink size={11} />
                       </a>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button className="btn-danger" onClick={() => deleteLink(l.id)} style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '5px' }}>
                         <Trash2 size={13} /> Delete
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
