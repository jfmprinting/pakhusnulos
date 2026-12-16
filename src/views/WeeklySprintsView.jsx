import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ROADMAP_300K_WEEKS, SPRINT_300K } from '../lib/roadmap300k';
import { Kanban, Target, Users, MessageSquare, DollarSign, ArrowRight } from 'lucide-react';

const formatRp = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(n) || 0);

export default function WeeklySprintsView() {
  const { setSelectedDate, setCurrentView } = useApp();
  const [phaseFilter, setPhaseFilter] = useState('ALL');
  const weeks = ROADMAP_300K_WEEKS.filter(w => phaseFilter === 'ALL' || w.phase === Number(phaseFilter));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
      <div className="os-card" style={{ padding: '16px', borderTop: '4px solid var(--color-revenue)' }}>
        <h1 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Kanban size={21} color="var(--color-revenue)" /> Roadmap Lead 300K Bersih/Hari
        </h1>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
          Target lantai Rp300.000/hari sebagai rolling 30 hari (Rp9 juta). Bottleneck adalah lead guru baru, bukan promo berulang ke grup lama yang sudah jenuh.
        </p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
          {['ALL','1','2','3'].map(phase => (
            <button key={phase} onClick={() => setPhaseFilter(phase)} className={`badge ${phaseFilter === phase ? 'badge-done' : 'badge-planned'}`} style={{ border: 'none', cursor: 'pointer', padding: '7px 12px' }}>
              {phase === 'ALL' ? 'Semua Fase' : `Fase ${phase}`}
            </button>
          ))}
        </div>
      </div>

      <div className="os-card" style={{ padding: '18px', background: 'linear-gradient(180deg, #111827 0%, #0F172A 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <span className="badge badge-done">SPRINT VALIDASI</span>
            <h2 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>{SPRINT_300K.title}</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{SPRINT_300K.start_date} s/d {SPRINT_300K.end_date} — {SPRINT_300K.focus}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Target sprint</div>
            <div className="font-mono" style={{ color: 'var(--color-revenue)', fontWeight: 800 }}>{formatRp(SPRINT_300K.target_net)} • {SPRINT_300K.target_leads} lead</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '9px', marginTop: '14px' }}>
          {SPRINT_300K.actions.map(item => (
            <button key={item.date} className="os-card-elevated" onClick={() => { setSelectedDate(item.date); setCurrentView('dashboard'); }} style={{ textAlign: 'left', cursor: 'pointer' }}>
              <div className="font-mono" style={{ fontSize: '11px', color: 'var(--color-revenue)' }}>{item.date}</div>
              <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '13px', margin: '3px 0' }}>{item.title}</strong>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{item.action}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
        {weeks.map(item => (
          <div key={item.week_number} className="os-card" style={{ padding: '18px', borderTop: `4px solid ${item.phase === 1 ? '#38BDF8' : item.phase === 2 ? '#F59E0B' : '#10B981'}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-channel-membership font-mono">PEKAN {item.week_number} • FASE {item.phase}</span>
                <span className="font-mono" style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.start_date} s/d {item.end_date}</span>
              </div>
              <h2 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>{item.focus}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', fontSize: '12px' }}>
                <div className="os-card-elevated"><strong style={{ color: '#38BDF8', display: 'flex', gap: '5px', alignItems: 'center' }}><Users size={13} /> Fokus lead</strong><p style={{ color: 'var(--text-secondary)', marginTop: '3px' }}>{item.lead_focus}</p></div>
                <div className="os-card-elevated"><strong style={{ color: '#FBBF24', display: 'flex', gap: '5px', alignItems: 'center' }}><Target size={13} /> Offer</strong><p style={{ color: 'var(--text-secondary)', marginTop: '3px' }}>{item.offer}</p></div>
                <div className="os-card-elevated"><strong style={{ color: '#4ADE80', display: 'flex', gap: '5px', alignItems: 'center' }}><MessageSquare size={13} /> WA & pendampingan</strong><p style={{ color: 'var(--text-secondary)', marginTop: '3px' }}>{item.wa_action}</p></div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', display: 'flex', gap: '4px', alignItems: 'center' }}><DollarSign size={12} /> Target pekan</div>
                <div className="font-mono" style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-revenue)' }}>{formatRp(item.target_net)} • {item.target_leads} lead</div>
              </div>
              <button className="btn-secondary" style={{ fontSize: '11px' }} onClick={() => { setSelectedDate(item.start_date); setCurrentView('dashboard'); }}>Buka <ArrowRight size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
