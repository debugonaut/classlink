'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { TEACHERS, BATCHES } from '@/lib/constants';
import { Link2, BookOpen, FlaskConical, Send, Pencil, Trash2, FileText } from 'lucide-react';

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
}

export default function TeacherPage() {
  const [code, setCode] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [teacher, setTeacher] = useState(null);
  const [codeError, setCodeError] = useState('');
  const [myLinks, setMyLinks] = useState([]);

  // Form fields
  const [subject, setSubject] = useState('');
  const [divChoice, setDivChoice] = useState('A');
  const [sessionType, setSessionType] = useState('theory'); // 'theory' or 'lab'
  const [selectedBatches, setSelectedBatches] = useState([]);
  const [meetingUrl, setMeetingUrl] = useState('');
  const [note, setNote] = useState('');
  const [durationMins, setDurationMins] = useState(55);
  const [posting, setPosting] = useState(false);
  const [postSuccess, setPostSuccess] = useState(false);
  const [postError, setPostError] = useState('');

  // Edit state
  const [editId, setEditId] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editSaving, setEditSaving] = useState(false);

  function verifyCode() {
    const upper = codeInput.trim().toUpperCase();
    if (TEACHERS[upper]) {
      setCode(upper);
      setTeacher(TEACHERS[upper]);
      setSubject(TEACHERS[upper].subjects[0] || '');
      setCodeError('');
    } else {
      setCodeError('Teacher code not found. Please check and try again.');
    }
  }

  async function fetchMyLinks() {
    if (!supabase || !code) return;
    const now = new Date().toISOString();
    const { data } = await supabase
      .from('posted_links')
      .select('*')
      .eq('teacher_code', code)
      .gt('expires_at', now)
      .order('created_at', { ascending: false });
    if (data) setMyLinks(data);
  }

  useEffect(() => {
    if (code) { fetchMyLinks(); }
  }, [code]);

  async function postLink(e) {
    e.preventDefault();
    if (!meetingUrl.trim()) { setPostError('Meeting URL is required.'); return; }
    if (!meetingUrl.startsWith('http')) { setPostError('Please paste a valid https:// link.'); return; }
    setPosting(true); setPostError('');

    // Theory = whole division, Lab = selected batches
    const batches = sessionType === 'theory'
      ? (divChoice === 'BOTH' ? ['A1','A2','A3','A4','B1','B2','B3','B4'] : BATCHES[divChoice])
      : selectedBatches;

    const now = new Date();
    const expiresAt = new Date(now.getTime() + durationMins * 60 * 1000);

    const payload = {
      teacher_code: code,
      teacher_name: teacher.name,
      subject_short: subject,
      subject_full: subject,
      division: divChoice,
      batches,
      meeting_url: meetingUrl.trim(),
      note: note.trim() || null,
      expires_at: expiresAt.toISOString(),
      is_manual: true,
    };

    if (!supabase) {
      setPostError('Database not connected. Please configure Supabase first.');
      setPosting(false); return;
    }

    const { error } = await supabase.from('posted_links').insert(payload);
    if (error) { setPostError(error.message); setPosting(false); return; }

    setPostSuccess(true);
    setMeetingUrl(''); setNote('');
    setPosting(false);
    setTimeout(() => setPostSuccess(false), 3000);
    fetchMyLinks();
  }

  async function deleteLink(id) {
    if (!supabase) return;
    await supabase.from('posted_links').delete().eq('id', id);
    fetchMyLinks();
  }

  async function saveEdit(id) {
    if (!supabase) return;
    setEditSaving(true);
    await supabase.from('posted_links').update({ meeting_url: editUrl, note: editNote || null }).eq('id', id);
    setEditId(null); setEditUrl(''); setEditNote('');
    setEditSaving(false);
    fetchMyLinks();
  }

  function toggleBatch(b) {
    setSelectedBatches(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  }

  const availableBatches = divChoice === 'BOTH' ? [...BATCHES.A, ...BATCHES.B] : (BATCHES[divChoice] || []);

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(8,13,26,0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 16px',
      }}>
        <div style={{ maxWidth: 680, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 10, height: 60 }}>
          <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #3b82f6, #2563eb)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🔗</div>
          <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Class<span style={{ color: '#3b82f6' }}>Link</span>
          </span>
          <span style={{ marginLeft: 'auto', fontSize: '13px', color: '#475569', fontWeight: 500 }}>Teacher Portal</span>
        </div>
      </header>

      <div className="page-container" style={{ paddingTop: '28px' }}>
        {/* Step 1: Code entry */}
        {!code && (
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px' }}>Post a Meeting Link</h1>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '28px' }}>Enter your teacher code to get started.</p>

            <div className="card" style={{ padding: '28px 24px' }}>
              <label className="input-label">Your Teacher Code</label>
              <input
                className="input-field"
                type="text"
                placeholder="Enter your code"
                value={codeInput}
                onChange={e => setCodeInput(e.target.value.toUpperCase())}
                onKeyDown={e => e.key === 'Enter' && verifyCode()}
                maxLength={6}
                autoFocus
                style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '0.1em', textAlign: 'center', marginBottom: '14px' }}
              />
              {codeError && <p style={{ fontSize: '13px', color: '#f87171', marginBottom: '12px' }}>{codeError}</p>}
              <button className="btn-primary" onClick={verifyCode} style={{ width: '100%' }}>
                Verify Code →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Post form */}
        {teacher && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h1 style={{ fontSize: '22px', fontWeight: 800 }}>Post a Link</h1>
                <p style={{ fontSize: '14px', color: '#34d399', marginTop: '2px', fontWeight: 600 }}>✓ {teacher.name}</p>
              </div>
              <button className="btn-ghost" onClick={() => { setCode(''); setTeacher(null); setCodeInput(''); }}>
                Change code
              </button>
            </div>

            <form onSubmit={postLink}>
              <div className="card" style={{ padding: '24px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* Subject */}
                <div>
                  <label className="input-label">Subject</label>
                  <input
                    className="input-field"
                    type="text"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    placeholder="Subject name"
                    list="subjects-list"
                  />
                  <datalist id="subjects-list">
                    {teacher.subjects.map(s => <option key={s} value={s} />)}
                  </datalist>
                </div>

                {/* Division */}
                <div>
                  <label className="input-label">Division</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['A', 'B', 'BOTH'].map(d => (
                      <button
                        key={d} type="button"
                        onClick={() => { setDivChoice(d); setSelectedBatches([]); }}
                        style={{
                          flex: 1, padding: '10px', borderRadius: '10px',
                          border: `1px solid ${divChoice === d ? 'rgba(59,130,246,0.6)' : 'rgba(255,255,255,0.08)'}`,
                          background: divChoice === d ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.03)',
                          color: divChoice === d ? '#60a5fa' : '#64748b',
                          fontWeight: 600, cursor: 'pointer', fontSize: '14px',
                          transition: 'all 0.2s',
                        }}
                      >{d}</button>
                    ))}
                  </div>
                </div>

                {/* Session Type */}
                <div>
                  <label className="input-label">Session Type</label>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: sessionType === 'lab' ? '12px' : '0' }}>
                    {[
                      { id: 'theory', icon: <BookOpen size={14} />, label: 'Theory / Lecture', desc: 'Entire division' },
                      { id: 'lab',    icon: <FlaskConical size={14} />, label: 'Lab / Practical',  desc: 'Specific batches' },
                    ].map(({ id, icon, label, desc }) => (
                      <button key={id} type="button"
                        onClick={() => { setSessionType(id); setSelectedBatches([]); }}
                        style={{
                          flex: 1, padding: '10px 12px', borderRadius: '10px', textAlign: 'left',
                          border: `1px solid ${sessionType === id ? 'rgba(16,185,129,0.5)' : 'rgba(255,255,255,0.07)'}`,
                          background: sessionType === id ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
                          color: sessionType === id ? '#34d399' : '#64748b',
                          cursor: 'pointer', transition: 'all 0.2s',
                        }}>
                        <div style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>{icon}{label}</div>
                        <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '2px' }}>{desc}</div>
                      </button>
                    ))}
                  </div>

                  {/* Theory: show info banner */}
                  {sessionType === 'theory' && (
                    <div style={{ padding: '10px 12px', background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '8px', fontSize: '13px', color: '#60a5fa' }}>
                      ✓ Will be sent to <strong>all batches</strong> in Division {divChoice === 'BOTH' ? 'A & B' : divChoice}
                    </div>
                  )}

                  {/* Lab: show batch checkboxes */}
                  {sessionType === 'lab' && (
                    <div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px', fontWeight: 500 }}>Select which batches this lab is for:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {availableBatches.map(b => (
                          <label key={b} className="checkbox-label">
                            <input type="checkbox" checked={selectedBatches.includes(b)} onChange={() => toggleBatch(b)} />
                            {b}
                          </label>
                        ))}
                      </div>
                      {selectedBatches.length === 0 && (
                        <div style={{ fontSize: '12px', color: '#ef4444', marginTop: '6px' }}>⚠ Select at least one batch</div>
                      )}
                    </div>
                  )}
                </div>

                {/* Meeting URL */}
                <div>
                  <label className="input-label">Meeting Link</label>
                  <textarea
                    className="input-field"
                    rows={3}
                    value={meetingUrl}
                    onChange={e => {
                      const val = e.target.value;
                      // Auto-extract URL from pasted invite text (Teams, GMeet, Zoom)
                      const match = val.match(/https?:\/\/[^\s<>"]+/);
                      if (match && val.includes('\n')) {
                        setMeetingUrl(match[0]);
                      } else {
                        setMeetingUrl(val);
                      }
                    }}
                    placeholder={"Paste the full invite or just the link — link will be extracted automatically"}
                    style={{ resize: 'vertical', fontFamily: 'inherit', fontSize: '13px', lineHeight: 1.5 }}
                  />
                  {meetingUrl && meetingUrl.startsWith('http') && (
                    <div style={{ marginTop: '6px', fontSize: '12px', color: '#34d399' }}>
                      ✓ Link ready: <span style={{ color: '#64748b', wordBreak: 'break-all' }}>{meetingUrl.length > 60 ? meetingUrl.substring(0, 60) + '…' : meetingUrl}</span>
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
                    <option value={165}>165 minutes (3 slots)</option>
                    <option value={240}>4 hours</option>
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
              </div>

              {postError && <p style={{ fontSize: '13px', color: '#f87171', marginBottom: '12px' }}>{postError}</p>}
              {postSuccess && <p style={{ fontSize: '14px', color: '#34d399', fontWeight: 600, marginBottom: '12px' }}>✓ Link posted successfully!</p>}

              <button className="btn-primary" type="submit" disabled={posting} style={{ width: '100%', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {posting ? <span className="spinner" /> : <><Send size={15} /> POST LINK</>}
              </button>
            </form>

            {/* My active links */}
            {myLinks.length > 0 && (
              <div style={{ marginTop: '32px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '14px', color: '#94a3b8' }}>
                  Your Active Links
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {myLinks.map(link => (
                    <div key={link.id} className="card" style={{ padding: '16px 20px' }}>
                      {editId === link.id ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <input className="input-field" value={editUrl} onChange={e => setEditUrl(e.target.value)} placeholder="New Teams URL" />
                          <input className="input-field" value={editNote} onChange={e => setEditNote(e.target.value)} placeholder="Note (optional)" />
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn-primary" onClick={() => saveEdit(link.id)} disabled={editSaving} style={{ flex: 1 }}>
                              {editSaving ? '…' : 'Save'}
                            </button>
                            <button className="btn-ghost" onClick={() => setEditId(null)}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <div>
                              <span style={{ fontWeight: 700, fontSize: '15px' }}>{link.subject_short}</span>
                              <span style={{ marginLeft: '8px' }} className="badge badge-blue">Div {link.division}</span>
                            </div>
                            <span style={{ fontSize: '12px', color: '#475569' }}>
                              Expires {formatDateTime(link.expires_at)}
                            </span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#475569', marginBottom: '8px', wordBreak: 'break-all' }}>
                            {link.meeting_url.substring(0, 50)}…
                          </div>
                          {link.note && <div style={{ fontSize: '12px', color: '#fbbf24', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}><FileText size={11} /> {link.note}</div>}
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn-ghost" style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '5px' }} onClick={() => {
                              setEditId(link.id); setEditUrl(link.meeting_url); setEditNote(link.note || '');
                            }}><Pencil size={13} /> Edit</button>
                            <button className="btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '5px' }} onClick={() => deleteLink(link.id)}><Trash2 size={13} /> Delete</button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
