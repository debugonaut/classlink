'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { TEACHERS, BATCHES } from '@/lib/constants';
import { BookOpen, FlaskConical, Send, Pencil, Trash2, FileText, Check } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ThemeToggle';

function formatDateTime(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export default function TeacherPage() {
  const [code, setCode]     = useState('');
  const [teacher, setTeacher] = useState(null);
  const [codeError, setCodeError] = useState('');

  // Form fields
  const [subject, setSubject]         = useState('');
  const [divChoice, setDivChoice]     = useState('A');
  const [sessionType, setSessionType] = useState('theory');
  const [selectedBatches, setSelectedBatches] = useState([]);
  const [meetingUrl, setMeetingUrl]   = useState('');
  const [note, setNote]               = useState('');
  const [durationMins, setDurationMins] = useState(55);

  // State
  const [posting, setPosting]     = useState(false);
  const [postError, setPostError] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);
  const [myLinks, setMyLinks]     = useState([]);
  const [editId, setEditId]       = useState(null);
  const [editUrl, setEditUrl]     = useState('');
  const [editNote, setEditNote]   = useState('');

  const DIVS = ['A', 'B', 'BOTH'];
  const availableBatches = divChoice === 'BOTH'
    ? ['A1','A2','A3','A4','B1','B2','B3','B4']
    : (BATCHES[divChoice] || []);

  function toggleBatch(b) {
    setSelectedBatches(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  }

  function verifyCode() {
    const t = TEACHERS[code.toUpperCase().trim()];
    if (t) { setTeacher({ ...t, code: code.toUpperCase().trim() }); setCodeError(''); }
    else setCodeError('Invalid teacher code. Please check and try again.');
  }

  async function fetchMyLinks() {
    if (!supabase || !teacher) return;
    const now = new Date().toISOString();
    const { data } = await supabase
      .from('posted_links').select('*')
      .eq('teacher_code', teacher.code)
      .gt('expires_at', now)
      .order('created_at', { ascending: false });
    if (data) setMyLinks(data);
  }

  useEffect(() => {
    if (teacher) fetchMyLinks();
    const t = setInterval(() => { if (teacher) fetchMyLinks(); }, 15000);
    return () => clearInterval(t);
  }, [teacher]);

  async function handlePost(e) {
    e.preventDefault();
    if (!subject.trim()) { setPostError('Enter a subject.'); return; }
    if (!meetingUrl.startsWith('http')) { setPostError('Please paste a valid https:// link.'); return; }
    if (sessionType === 'lab' && selectedBatches.length === 0) { setPostError('Select at least one batch.'); return; }
    setPosting(true); setPostError('');

    const batches = sessionType === 'theory'
      ? (divChoice === 'BOTH' ? ['A1','A2','A3','A4','B1','B2','B3','B4'] : BATCHES[divChoice])
      : selectedBatches;

    const expiresAt = new Date(Date.now() + durationMins * 60000).toISOString();

    try {
      if (!supabase) throw new Error('DB not configured');
      const { error } = await supabase.from('posted_links').insert({
        teacher_code: teacher.code,
        teacher_name: teacher.name,
        subject_short: subject.trim().toUpperCase(),
        division: divChoice,
        batches,
        meeting_url: meetingUrl.trim(),
        note: note.trim() || null,
        expires_at: expiresAt,
      });
      if (error) throw error;
      setPostSuccess(true);
      setSubject(''); setMeetingUrl(''); setNote('');
      setSelectedBatches([]); setSessionType('theory');
      setTimeout(() => setPostSuccess(false), 3000);
      fetchMyLinks();
    } catch (err) {
      setPostError(err.message || 'Failed to post link.');
    } finally {
      setPosting(false);
    }
  }

  async function deleteLink(id) {
    if (!supabase) return;
    await supabase.from('posted_links').delete().eq('id', id);
    setMyLinks(prev => prev.filter(l => l.id !== id));
  }

  async function saveEdit(id) {
    if (!supabase) return;
    await supabase.from('posted_links').update({ meeting_url: editUrl, note: editNote || null }).eq('id', id);
    setEditId(null);
    fetchMyLinks();
  }

  /* ——— CODE GATE ——— */
  if (!teacher) {
    return (
      <main style={{ minHeight: '100vh', background: 'var(--bg-page)', display: 'flex', flexDirection: 'column' }}>
        <header className="page-header">
          <div style={{ maxWidth: 440, margin: '0 auto' }}>
            <div className="page-header-top">
              <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
              <ThemeToggle />
            </div>
            <div className="page-header-title">Teacher Portal</div>
            <div className="page-header-sub">Post live class links to your students</div>
          </div>
        </header>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
          <div className="card" style={{ width: '100%', maxWidth: '380px', padding: '32px 28px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Your code was shared by the coordinator.
            </div>
            <label className="input-label" style={{ marginTop: '16px' }}>Teacher Code</label>
            <input
              className="input-field"
              type="text"
              value={code}
              onChange={e => setCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && verifyCode()}
              placeholder="Enter your code"
              autoFocus
              style={{ marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 900 }}
            />
            {codeError && <p style={{ fontSize: '13px', fontWeight: 700, color: '#ef4444', marginBottom: '10px' }}>{codeError}</p>}
            <button className="btn-primary" onClick={verifyCode} style={{ width: '100%' }}>
              Verify →
            </button>
          </div>
        </div>
      </main>
    );
  }

  /* ——— PORTAL ——— */
  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <header className="page-header">
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div className="page-header-top">
            <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ThemeToggle />
              <button onClick={() => setTeacher(null)} style={{
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '8px',
                padding: '6px 12px', cursor: 'pointer', color: '#fff', fontFamily: 'inherit',
                fontSize: '13px', fontWeight: 800,
              }}>Logout</button>
            </div>
          </div>
          <div className="page-header-title">Post a Link</div>
          <div className="page-header-sub">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
              {teacher.name}
            </span>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 16px 48px' }}>
        <div className="card" style={{ padding: '24px 22px', marginBottom: '20px' }}>
          <form onSubmit={handlePost} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Subject */}
            <div>
              <label className="input-label">Subject</label>
              <input
                className="input-field"
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="e.g. ADS, DBMS, OS"
                required
              />
            </div>

            {/* Division */}
            <div>
              <label className="input-label">Division</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {DIVS.map(d => (
                  <button key={d} type="button" className={`pill-btn${divChoice === d ? ' active' : ''}`}
                    onClick={() => { setDivChoice(d); setSelectedBatches([]); }}>
                    {d === 'BOTH' ? 'Both' : `Div ${d}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Session Type */}
            <div>
              <label className="input-label">Session Type</label>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                {[
                  { id: 'theory', icon: <BookOpen size={14} />, label: 'Theory', desc: 'Entire division' },
                  { id: 'lab',    icon: <FlaskConical size={14} />, label: 'Lab / Practical', desc: 'Specific batches' },
                ].map(({ id, icon, label, desc }) => (
                  <button key={id} type="button"
                    onClick={() => { setSessionType(id); setSelectedBatches([]); }}
                    style={{
                      flex: 1, padding: '12px 14px', borderRadius: '12px', textAlign: 'left',
                      border: `1.5px solid ${sessionType === id ? 'var(--primary)' : 'var(--border-strong)'}`,
                      background: sessionType === id ? 'var(--primary-muted)' : 'var(--bg-tag)',
                      cursor: 'pointer', transition: 'all 0.18s', fontFamily: 'inherit',
                    }}>
                    <div style={{ fontSize: '13px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', color: sessionType === id ? 'var(--primary)' : 'var(--text-secondary)' }}>
                      {icon}{label}
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</div>
                  </button>
                ))}
              </div>

              {sessionType === 'theory' && (
                <div style={{ padding: '10px 14px', background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '10px', fontSize: '13px', fontWeight: 700, color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Check size={13} /> Sends to all batches in Division {divChoice === 'BOTH' ? 'A & B' : divChoice}
                </div>
              )}

              {sessionType === 'lab' && (
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Select batches</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {availableBatches.map(b => (
                      <label key={b} className="checkbox-label">
                        <input type="checkbox" checked={selectedBatches.includes(b)} onChange={() => toggleBatch(b)} />
                        {b}
                      </label>
                    ))}
                  </div>
                  {selectedBatches.length === 0 && (
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#ef4444', marginTop: '6px' }}>Select at least one batch</div>
                  )}
                </div>
              )}
            </div>

            {/* Meeting link */}
            <div>
              <label className="input-label">Meeting Link</label>
              <textarea
                className="input-field"
                rows={3}
                value={meetingUrl}
                onChange={e => {
                  const val = e.target.value;
                  const match = val.match(/https?:\/\/[^\s<>"]+/);
                  if (match && val.includes('\n')) setMeetingUrl(match[0]);
                  else setMeetingUrl(val);
                }}
                placeholder="Paste the full invite or just the link — auto-extracted"
                style={{ resize: 'vertical', fontSize: '13px', lineHeight: 1.5 }}
              />
              {meetingUrl && meetingUrl.startsWith('http') && (
                <div style={{ marginTop: '6px', fontSize: '12px', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Check size={12} /> Link ready
                </div>
              )}
            </div>

            {/* Duration */}
            <div>
              <label className="input-label">Link Active Duration</label>
              <select className="input-field" value={durationMins} onChange={e => setDurationMins(Number(e.target.value))}>
                <option value={30}>30 minutes</option>
                <option value={55}>55 minutes (1 slot)</option>
                <option value={110}>110 minutes (2 slots)</option>
                <option value={180}>3 hours</option>
              </select>
            </div>

            {/* Note */}
            <div>
              <label className="input-label">Note (optional)</label>
              <input
                className="input-field"
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="e.g. Use waiting room · Password: 1234"
              />
            </div>

            {postError && <p style={{ fontSize: '13px', fontWeight: 700, color: '#f87171' }}>{postError}</p>}
            {postSuccess && (
              <p style={{ fontSize: '14px', fontWeight: 800, color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={16} /> Link posted successfully!
              </p>
            )}

            <button className="btn-primary" type="submit" disabled={posting} style={{ width: '100%', padding: '15px' }}>
              {posting ? <span className="spinner" /> : <><Send size={15} /> POST LINK</>}
            </button>
          </form>
        </div>

        {/* Active links */}
        {myLinks.length > 0 && (
          <div>
            <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Your Active Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {myLinks.map(link => (
                <div key={link.id} className="card" style={{ padding: '16px 18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '16px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '2px' }}>{link.subject_short}</div>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
                        Div {link.division} · {(link.batches || []).join(', ')} · Posted {formatDateTime(link.created_at)}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px', wordBreak: 'break-all' }}>
                        {link.meeting_url.substring(0, 55)}…
                      </div>
                      {link.note && (
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#d97706', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FileText size={11} /> {link.note}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                      <button className="btn-ghost" style={{ fontSize: '12px', padding: '6px 10px' }} onClick={() => { setEditId(link.id); setEditUrl(link.meeting_url); setEditNote(link.note || ''); }}>
                        <Pencil size={12} /> Edit
                      </button>
                      <button className="btn-danger" style={{ padding: '6px 10px' }} onClick={() => deleteLink(link.id)}>
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                  {editId === link.id && (
                    <div style={{ marginTop: '14px', padding: '14px', background: 'var(--bg-page)', borderRadius: '10px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <input className="input-field" style={{ fontSize: '13px' }} value={editUrl} onChange={e => setEditUrl(e.target.value)} placeholder="New meeting URL" />
                      <input className="input-field" style={{ fontSize: '13px' }} value={editNote} onChange={e => setEditNote(e.target.value)} placeholder="Note (optional)" />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn-primary" style={{ flex: 1, padding: '10px' }} onClick={() => saveEdit(link.id)}>Save</button>
                        <button className="btn-ghost" style={{ padding: '10px 14px' }} onClick={() => setEditId(null)}>Cancel</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
