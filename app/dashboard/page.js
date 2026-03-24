'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getTodaySlots, linkMatchesStudent, isSlotEnded } from '@/lib/timetable';
import { Settings, Clock, ExternalLink, FileText, Sunset, CalendarOff, AlertTriangle } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ThemeToggle';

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

  if (ended && !link) {
    return (
      <div className="slot-card-ended" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--slot-done-text)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '2px' }}>
            {slot.start} – {slot.end}
          </div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--slot-done-text)' }}>{slot.subject}</div>
          {slot.teacherName && <div style={{ fontSize: '12px', color: 'var(--slot-done-text)', marginTop: '1px' }}>{slot.teacherName}</div>}
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--slot-done-text)', background: 'var(--bg-tag)', padding: '3px 10px', borderRadius: '99px', border: '1px solid var(--border)' }}>
          Ended
        </span>
      </div>
    );
  }

  if (!link) {
    return (
      <div className="slot-card-waiting" style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '3px' }}>
              {slot.start} – {slot.end}
            </div>
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-secondary)' }}>{slot.subject}</div>
            {slot.teacherName && <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>{slot.teacherName}</div>}
          </div>
          <div className="pulse-wait" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            <Clock size={13} /> Waiting…
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="slot-card-active" style={{ padding: '16px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '4px' }}>
            <div className="live-dot" />
            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Link Posted</span>
            {link.created_at && (
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>
                at {new Date(link.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
              </span>
            )}
          </div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '3px' }}>
            {slot.start} – {slot.end}
          </div>
          <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--text-primary)' }}>{slot.subject}</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '1px' }}>{link.teacher_name || slot.teacherName}</div>
          {link.note && (
            <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: 700, color: '#d97706', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '10px', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={12} /> {link.note}
            </div>
          )}
        </div>
        <div style={{ flexShrink: 0 }}>
          <a className="btn-join" href={link.meeting_url} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={14} /> JOIN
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
        .from('posted_links').select('*').gt('expires_at', now).order('created_at', { ascending: false });
      if (data) setLinks(data);
    } catch {}
    setLastUpdated(new Date());
  }, [division, batch]);

  useEffect(() => {
    if (!division || !batch) return;
    fetchLinks();
    const poll = setInterval(fetchLinks, 5000);
    if (supabase) {
      const ch = supabase.channel('posted_links_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'posted_links' }, fetchLinks)
        .subscribe();
      return () => { clearInterval(poll); supabase.removeChannel(ch); };
    }
    return () => clearInterval(poll);
  }, [division, batch, fetchLinks]);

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
    <main style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      {/* Red curved header */}
      <header className="page-header">
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div className="page-header-top">
            <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="badge-red-solid">Div {division}</span>
              <span className="badge-red-solid">{batch}</span>
              <ThemeToggle />
              <button onClick={resetPrefs} title="Change batch" style={{
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '8px',
                padding: '6px 8px', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center',
              }}>
                <Settings size={16} />
              </button>
            </div>
          </div>
          <div className="page-header-title">Today's Schedule</div>
          <div className="page-header-sub">{formatDate(new Date())}</div>
        </div>
      </header>

      <div className="page-container">
        {/* Status + update indicator */}
        {!isWknd && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
            <div className="status-bar">
              <div className="live-dot" style={{ width: 6, height: 6 }} />
              <span>Updated {secondsAgo()}</span>
            </div>
          </div>
        )}

        {/* Weekend */}
        {isWknd && (
          <div className="card" style={{ padding: '40px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
              <Sunset size={52} color="var(--primary)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '6px' }}>It's the weekend!</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>No classes scheduled. Enjoy your break.</div>
          </div>
        )}

        {/* No slots */}
        {!isWknd && slots.length === 0 && (
          <div className="card" style={{ padding: '40px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
              <CalendarOff size={52} color="var(--text-muted)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: '18px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '6px' }}>No classes today</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>Nothing in the timetable for {batch} today.</div>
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

        {/* No Supabase warning */}
        {!supabase && !isWknd && (
          <div style={{ marginTop: '20px', padding: '14px 16px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '14px' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#d97706', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={14} /> <strong>Database not connected.</strong> Live links won't appear until Supabase is configured.
            </p>
          </div>
        )}

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--border-strong)' }}>MIT Academy of Engineering · SY BTech SE · Sem IV</p>
        </div>
      </div>
    </main>
  );
}
