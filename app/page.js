'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BATCHES } from '@/lib/constants';
import { ChevronLeft } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ThemeToggle';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedDiv, setSelectedDiv] = useState(null);

  useEffect(() => {
    const div = localStorage.getItem('cl_division');
    const batch = localStorage.getItem('cl_batch');
    if (div && batch) router.replace('/dashboard');
  }, [router]);

  function pickDivision(div) { setSelectedDiv(div); setStep(2); }

  function pickBatch(batch) {
    localStorage.setItem('cl_division', selectedDiv);
    localStorage.setItem('cl_batch', batch);
    router.replace('/dashboard');
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      {/* Red curved header */}
      <header className="page-header">
        <div style={{ maxWidth: 440, margin: '0 auto' }}>
          <div className="page-header-top">
            <span className="page-header-eyebrow">MIT AOE · ClassLink</span>
            <ThemeToggle />
          </div>
          <div className="page-header-title">
            {step === 1 ? 'Your Division' : 'Your Batch'}
          </div>
          <div className="page-header-sub">
            {step === 1
              ? 'SY BTech · Computer Engineering (SE) · Sem IV'
              : `Division ${selectedDiv} · Pick your batch`}
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 440, margin: '0 auto', padding: '28px 20px 48px' }}>
        {step === 1 && (
          <>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Choose division
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              {['A', 'B'].map(div => (
                <button
                  key={div}
                  onClick={() => pickDivision(div)}
                  className="card"
                  style={{
                    padding: '28px 16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: '2px solid var(--border)',
                    textAlign: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lifted)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <div style={{ fontSize: '48px', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{div}</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginTop: '6px' }}>Division {div}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && selectedDiv && (
          <>
            <button
              onClick={() => setStep(1)}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '14px', fontWeight: 800, marginBottom: '20px', padding: '0', display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'inherit' }}
            >
              <ChevronLeft size={16} /> Back to Division
            </button>

            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Division {selectedDiv} — choose batch
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {BATCHES[selectedDiv].map(batch => (
                <button
                  key={batch}
                  onClick={() => pickBatch(batch)}
                  className="card"
                  style={{
                    padding: '22px 16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: '2px solid var(--border)',
                    textAlign: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lifted)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{batch}</div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', marginTop: '6px' }}>Batch {batch}</div>
                </button>
              ))}
            </div>
          </>
        )}

        <p style={{ marginTop: '32px', fontSize: '12px', fontWeight: 600, color: 'var(--border-strong)', textAlign: 'center' }}>
          Saved in your browser · Won't be asked again
        </p>
      </div>
    </main>
  );
}
