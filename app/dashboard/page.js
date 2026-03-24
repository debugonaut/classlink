'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getTodaySlots, linkMatchesStudent, isSlotEnded } from '@/lib/timetable';
import { Link2, Settings, Clock, ExternalLink, FileText, Sunset, CalendarOff, AlertTriangle } from 'lucide-react';

const DAYS_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatDate(d) {
  return `${DAYS_FULL[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function now24h() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`;
}

function SlotCard({ slot, link }) {
  const ended = isSlotEnded(slot.end);
  const current = now24h();
  const isNow = current >= slot.start && current <= slot.end;

  const typeColors = { lab: '#f59e0b', theory: '#3b82f6', project: '#a78bfa' };
  const typeColor = typeColors[slot.type] || '#64748b';

  if (ended && !link) {
    return (
      <div className="slot-card-ended" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '12px', color: '#374151', fontWeight: 600, marginBottom: '4px' }}>
              {slot.start} – {slot.end}
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#374151' }}>{slot.subject}</div>
            {slot.teacherName && <div style={{ fontSize: '12px', color: '#374151', marginTop: '2px' }}>{slot.teacherName}</div>}
          </div>
          <span style={{ fontSize: '11px', color: '#374151', background: 'rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '99px' }}>
            Ended
          </span>
        </div>
      </div>
    );
  }

  if (!link) {
    return (
      <div className="slot-card-waiting" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>
              {slot.start} – {slot.end}
            </div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#94a3b8' }}>{slot.subject}</div>
            {slot.teacherName && <div style={{ fontSize: '13px', color: '#475569', marginTop: '2px' }}>{slot.teacherName}</div>}
            <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
              <span className="badge badge-gray" style={{ textTransform: 'capitalize' }}>{slot.type}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div className="pulse-wait" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#475569', whiteSpace: 'nowrap' }}>
              <Clock size={12} /> Waiting for link…
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="slot-card-active" style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
            <div className="live-dot" />
            <span style={{ fontSize: '12px', color: '#34d399', fontWeight: 600 }}>LINK POSTED</span>
            {link.created_at && (
              <span style={{ fontSize: '11px', color: '#475569' }}>
                at {new Date(link.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
              </span>
            )}
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>
            {slot.start} – {slot.end}
          </div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#f0f4ff' }}>{slot.subject}</div>
          <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '2px' }}>{link.teacher_name || slot.teacherName}</div>
          {link.note && (
            <div style={{ marginTop: '8px', fontSize: '13px', color: '#fbbf24', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '8px', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={12} /> {link.note}
            </div>
          )}
        </div>
        <div style={{ flexShrink: 0 }}>
          <a className="btn-join" href={link.meeting_url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ExternalLink size={14} /> JOIN CLASS
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const [division, setDivision] = useState(null);
  const [batch, setBatch] = useState(null);
  const [slots, setSlots] = useState([]);
  const [links, setLinks] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [currentTime, setCurrentTime] = useState('');
  const [isWknd, setIsWknd] = useState(false);

  useEffect(() => {
    const div = localStorage.getItem('cl_division');
    const b = localStorage.getItem('cl_batch');
    if (!div || !b) { router.replace('/'); return; }
    setDivision(div);
    setBatch(b);

    const day = new Date().getDay();
    if (day === 0 || day === 6) setIsWknd(true);
    else setSlots(getTodaySlots(div, b));
  }, [router]);

  const fetchLinks = useCallback(async () => {
    if (!supabase || !division || !batch) { setLastUpdated(new Date()); return; }
    try {
      const now = new Date().toISOString();
      const { data } = await supabase
        .from('posted_links')
        .select('*')
        .gt('expires_at', now)
        .order('created_at', { ascending: false });
      if (data) setLinks(data);
    } catch {}
    setLastUpdated(new Date());
  }, [division, batch]);

  useEffect(() => {
    if (!division || !batch) return;
    fetchLinks();
    const poll = setInterval(fetchLinks, 5000);

    // Supabase Realtime
    if (supabase) {
      const channel = supabase
        .channel('posted_links_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'posted_links' }, fetchLinks)
        .subscribe();
      return () => { clearInterval(poll); supabase.removeChannel(channel); };
    }
    return () => clearInterval(poll);
  }, [division, batch, fetchLinks]);

  // Clock ticker
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setCurrentTime(`${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`);
    };
    tick();
    const t = setInterval(tick, 10000);
    return () => clearInterval(t);
  }, []);

  function getSlotLink(slot) {
    return links.find(l =>
      linkMatchesStudent(l, division, batch) &&
      l.subject_short.trim().toLowerCase() === slot.subject.trim().toLowerCase()
    ) || null;
  }

  function resetPrefs() {
    localStorage.removeItem('cl_division');
    localStorage.removeItem('cl_batch');
    router.replace('/');
  }

  function secondsAgo() {
    if (!lastUpdated) return '';
    const s = Math.round((Date.now() - lastUpdated) / 1000);
    if (s < 5) return 'just now';
    if (s < 60) return `${s}s ago`;
    return `${Math.round(s/60)}m ago`;
  }

  if (!division) return null;

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(8,13,26,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        padding: '0 16px',
      }}>
        <div style={{ maxWidth: 680, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34,
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              borderRadius: '9px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Link2 size={18} color="#fff" strokeWidth={2.5} /></div>
            <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Class<span style={{ color: '#3b82f6' }}>Link</span>
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <span className="badge badge-blue">Div {division}</span>
              <span className="badge badge-green">{batch}</span>
            </div>
            <button onClick={resetPrefs} title="Change batch" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              padding: '6px 8px',
              cursor: 'pointer',
              color: '#64748b',
              fontSize: '14px',
              transition: 'all 0.2s',
            }} onMouseEnter={e => e.currentTarget.style.color='#94a3b8'} onMouseLeave={e => e.currentTarget.style.color='#64748b'}>
              <Settings size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="page-container" style={{ paddingTop: '24px' }}>
        {/* Date + status */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>
              {formatDate(new Date())}
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#f0f4ff', marginTop: '2px' }}>
              {isWknd ? 'No Classes Today' : "Today's Schedule"}
            </div>
          </div>
          {!isWknd && (
            <div className="status-bar">
              <div className="live-dot" style={{ width: 6, height: 6 }} />
              <span>Updated {secondsAgo()}</span>
            </div>
          )}
        </div>

        {/* Weekend message */}
        {isWknd && (
          <div className="card" style={{ padding: '32px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}><Sunset size={48} color="#f59e0b" strokeWidth={1.5} /></div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#f0f4ff', marginBottom: '6px' }}>It's the weekend!</div>
            <div style={{ fontSize: '14px', color: '#64748b' }}>No classes scheduled. Enjoy your break.</div>
          </div>
        )}

        {/* No slots for today */}
        {!isWknd && slots.length === 0 && (
          <div className="card" style={{ padding: '32px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}><CalendarOff size={48} color="#475569" strokeWidth={1.5} /></div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#f0f4ff', marginBottom: '6px' }}>No classes scheduled</div>
            <div style={{ fontSize: '14px', color: '#64748b' }}>Nothing in the timetable for {batch} today.</div>
          </div>
        )}

        {/* Slot cards */}
        {!isWknd && slots.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {slots.map((slot, i) => (
              <SlotCard key={i} slot={slot} link={getSlotLink(slot)} />
            ))}
          </div>
        )}

        {/* Supabase not configured warning */}
        {!supabase && !isWknd && (
          <div style={{ marginTop: '20px', padding: '14px 16px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '12px' }}>
            <p style={{ fontSize: '13px', color: '#fbbf24', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={14} /> <strong>Database not connected.</strong> Showing timetable skeleton only — live links won't appear until Supabase is configured.
            </p>
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#1e293b' }}>MIT Academy of Engineering · SY BTech SE · Sem IV</p>
        </div>
      </div>
    </main>
  );
}
