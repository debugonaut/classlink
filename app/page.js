'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BATCHES } from '@/lib/constants';
import { Link2, ChevronLeft } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1 = pick division, 2 = pick batch
  const [selectedDiv, setSelectedDiv] = useState(null);

  // If already onboarded, redirect to dashboard
  useEffect(() => {
    const div = localStorage.getItem('cl_division');
    const batch = localStorage.getItem('cl_batch');
    if (div && batch) router.replace('/dashboard');
  }, [router]);

  function pickDivision(div) {
    setSelectedDiv(div);
    setStep(2);
  }

  function pickBatch(batch) {
    localStorage.setItem('cl_division', selectedDiv);
    localStorage.setItem('cl_batch', batch);
    router.replace('/dashboard');
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
      {/* Logo / Brand */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(59,130,246,0.5)',
          }}>
            <Link2 size={22} color="#fff" strokeWidth={2.5} /></div>
          <span style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.03em', color: '#f0f4ff' }}>
            Class<span style={{ color: '#3b82f6' }}>Link</span>
          </span>
        </div>
        <p style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>MIT Academy of Engineering, Alandi</p>
      </div>

      {/* Card */}
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '32px 28px' }}>
        {step === 1 && (
          <>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px', color: '#f0f4ff' }}>
              Which division are you in?
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '28px' }}>
              SY BTech · Computer Engineering (SE) · Sem IV
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              {['A', 'B'].map(div => (
                <button
                  key={div}
                  onClick={() => pickDivision(div)}
                  style={{
                    padding: '24px 16px',
                    background: 'rgba(59,130,246,0.08)',
                    border: '1px solid rgba(59,130,246,0.2)',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    color: '#f0f4ff',
                    textAlign: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(59,130,246,0.18)';
                    e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,130,246,0.3)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(59,130,246,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ fontSize: '40px', fontWeight: 900, color: '#3b82f6', marginBottom: '4px' }}>{div}</div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500 }}>Division {div}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && selectedDiv && (
          <>
            <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '13px', marginBottom: '16px', padding: '0', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ChevronLeft size={16} /> Back
            </button>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px', color: '#f0f4ff' }}>
              Which batch are you in?
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '28px' }}>
              Division {selectedDiv} · Pick your batch
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {BATCHES[selectedDiv].map(batch => (
                <button
                  key={batch}
                  onClick={() => pickBatch(batch)}
                  style={{
                    padding: '20px 16px',
                    background: 'rgba(16,185,129,0.07)',
                    border: '1px solid rgba(16,185,129,0.18)',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    color: '#f0f4ff',
                    textAlign: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(16,185,129,0.15)';
                    e.currentTarget.style.borderColor = 'rgba(16,185,129,0.4)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(16,185,129,0.25)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(16,185,129,0.07)';
                    e.currentTarget.style.borderColor = 'rgba(16,185,129,0.18)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ fontSize: '32px', fontWeight: 900, color: '#10b981', marginBottom: '4px' }}>{batch}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>Batch {batch}</div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <p style={{ marginTop: '24px', fontSize: '12px', color: '#334155', textAlign: 'center' }}>
        This is saved in your browser · You won't be asked again
      </p>
    </main>
  );
}
