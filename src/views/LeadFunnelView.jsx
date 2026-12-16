import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { LEAD_STATUSES, normalizeWhatsapp } from '../lib/roadmap300k';
import { Users, Plus, Search, Download, MessageSquare, Copy, Trash2, AlertTriangle, CheckCircle2, Pencil } from 'lucide-react';

const formatRp = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(n) || 0);
const dateKey = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value).slice(0, 10);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const statusLabel = (id) => LEAD_STATUSES.find(s => s.id === id)?.label || id;
const emptyForm = {
  name: '', whatsapp: '', source_code: 'TT-PRES-01', platform: 'TikTok', campaign: 'presensi-kelas',
  education_level: '', role: '', class_count: '', main_problem: '', status: 'new',
  customer_type: 'unknown', next_follow_up_at: '', notes: ''
};

export default function LeadFunnelView() {
  const { leads, leadActivities, campaignSources, funnelTemplates, leadDataSource, addLead, updateLead, deleteLead, showToast, selectedDate } = useApp();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [problemFilter, setProblemFilter] = useState('all');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const today = selectedDate || dateKey(new Date());
  const metrics = useMemo(() => {
    const start7 = new Date(`${today}T00:00:00`); start7.setDate(start7.getDate() - 6);
    const start30 = new Date(`${today}T00:00:00`); start30.setDate(start30.getDate() - 29);
    const inRange = (lead, start) => {
      const d = new Date(lead.created_at);
      return !Number.isNaN(d.getTime()) && d >= start && dateKey(d) <= today;
    };
    const purchased = leads.filter(l => l.status === 'purchased');
    const newBuyers = purchased.filter(l => l.customer_type === 'new').length;
    return {
      today: leads.filter(l => dateKey(l.created_at) === today).length,
      last7: leads.filter(l => inRange(l, start7)).length,
      last30: leads.filter(l => inRange(l, start30)).length,
      group: leads.filter(l => ['group_joined','installing','installed','offer_sent','purchased'].includes(l.status) || l.group_joined_at).length,
      installed: leads.filter(l => ['installed','offer_sent','purchased'].includes(l.status) || l.first_attendance_at).length,
      purchased: purchased.length,
      newBuyers,
      conversion: leads.length ? (purchased.length / leads.length) * 100 : 0,
      due: leads.filter(l => l.next_follow_up_at && dateKey(l.next_follow_up_at) <= today && !['purchased','lost','do_not_contact'].includes(l.status)).length
    };
  }, [leads, today]);

  const filtered = useMemo(() => leads.filter(lead => {
    const haystack = `${lead.name || ''} ${lead.whatsapp || ''} ${lead.source_code || ''} ${lead.notes || ''}`.toLowerCase();
    return (!query || haystack.includes(query.toLowerCase()))
      && (statusFilter === 'all' || lead.status === statusFilter)
      && (sourceFilter === 'all' || lead.source_code === sourceFilter)
      && (problemFilter === 'all' || lead.main_problem === problemFilter);
  }), [leads, query, statusFilter, sourceFilter, problemFilter]);

  const selectedLead = leads.find(l => l.id === selectedLeadId) || filtered[0] || null;
  const duplicateNumbers = useMemo(() => {
    const counts = new Map();
    leads.forEach(l => counts.set(l.whatsapp, (counts.get(l.whatsapp) || 0) + 1));
    return new Set([...counts.entries()].filter(([, count]) => count > 1).map(([number]) => number));
  }, [leads]);

  const resetForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(false); };
  const startEdit = (lead) => {
    setEditingId(lead.id);
    setForm({
      ...emptyForm, ...lead,
      class_count: lead.class_count ?? '',
      next_follow_up_at: lead.next_follow_up_at ? dateKey(lead.next_follow_up_at) : '',
      education_level: lead.education_level || '', role: lead.role || '', main_problem: lead.main_problem || '', notes: lead.notes || ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      whatsapp: normalizeWhatsapp(form.whatsapp),
      next_follow_up_at: form.next_follow_up_at ? new Date(`${form.next_follow_up_at}T09:00:00`).toISOString() : null
    };
    if (editingId) await updateLead(editingId, payload, 'Data lead diedit');
    else await addLead(payload);
    resetForm();
  };

  const changeStatus = async (lead, status) => {
    const now = new Date().toISOString();
    const updates = { status };
    if (status === 'group_joined' && !lead.group_joined_at) updates.group_joined_at = now;
    if (status === 'installing' && !lead.install_started_at) updates.install_started_at = now;
    if (status === 'installed' && !lead.first_attendance_at) updates.first_attendance_at = now;
    if (status === 'offer_sent' && !lead.offer_sent_at) {
      updates.offer_sent_at = now;
      updates.offer_sent = lead.main_problem === 'soal' ? 'soal' : lead.main_problem === 'modul' ? 'modul' : 'tidak_ada';
    }
    await updateLead(lead.id, updates);
  };

  const copyTemplate = async (template) => {
    const text = String(template.body || '').replaceAll('{{nama}}', selectedLead?.name || 'Bapak/Ibu');
    await navigator.clipboard.writeText(text);
    showToast(`Sequence ${template.title} disalin`);
  };

  const exportCsv = () => {
    const headers = ['created_at','name','whatsapp','source_code','platform','campaign','education_level','role','class_count','main_problem','status','customer_type','next_follow_up_at','purchased_product','purchase_amount','notes'];
    const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
    const csv = [headers.join(','), ...filtered.map(lead => headers.map(h => escape(lead[h])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = `lead-funnel-${today}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const inputStyle = { width: '100%', fontSize: '12px' };
  const labelStyle = { display: 'block', fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
      <div className="os-card" style={{ padding: '16px', borderTop: '4px solid var(--color-revenue)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', gap: '8px', alignItems: 'center' }}><Users size={21} color="var(--color-revenue)" /> Lead Funnel Presensi Kelas</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '3px' }}>Bottleneck: lead guru baru. Grup lama jenuh, jadi ukur lead masuk, instalasi, dan pembeli baru.</p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge badge-planned">{leadDataSource === 'supabase' ? 'Data: Supabase' : 'Data: Lokal (migration belum tersedia)'}</span>
            <button className="btn-secondary" onClick={exportCsv} style={{ fontSize: '12px' }}><Download size={14} /> CSV</button>
            <button className="btn-primary" onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(!showForm); }} style={{ fontSize: '12px' }}><Plus size={14} /> Tambah Lead</button>
          </div>
        </div>
        {leadDataSource !== 'supabase' && (
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', fontSize: '12px', color: '#FDE68A', background: 'rgba(245,158,11,.09)', border: '1px solid rgba(245,158,11,.28)', padding: '10px', borderRadius: 'var(--radius-md)' }}>
            <AlertTriangle size={16} /> Lead sementara tersimpan di browser ini. Jalankan migration 003 dan login admin agar tersimpan di Supabase.
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
        {[
          ['Lead hari ini', metrics.today], ['Lead 7 hari', metrics.last7], ['Lead 30 hari', metrics.last30],
          ['Masuk grup', metrics.group], ['Presensi pertama', metrics.installed], ['Pembeli baru', metrics.newBuyers],
          ['Conversion', `${metrics.conversion.toFixed(1)}%`], ['Follow-up jatuh tempo', metrics.due]
        ].map(([label, value]) => (
          <div key={label} className="os-card-elevated" style={{ padding: '13px' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{label}</div>
            <div className="font-mono" style={{ fontSize: '23px', fontWeight: 800, color: label.includes('Follow') && metrics.due ? '#FBBF24' : 'var(--text-primary)' }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="os-card" style={{ padding: '14px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>Pipeline Status</h2>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {LEAD_STATUSES.map(status => (
            <button key={status.id} onClick={() => setStatusFilter(statusFilter === status.id ? 'all' : status.id)} className="os-card-elevated" style={{ minWidth: '128px', textAlign: 'left', cursor: 'pointer', borderColor: statusFilter === status.id ? 'var(--color-revenue)' : undefined }}>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{status.label}</div>
              <div className="font-mono" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>{leads.filter(l => l.status === status.id).length}</div>
            </button>
          ))}
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="os-card" style={{ padding: '16px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>{editingId ? 'Edit Lead' : 'Tambah Lead Manual'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
            <div><label style={labelStyle}>Nama</label><input required className="input-field" style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><label style={labelStyle}>Nomor WA</label><input required className="input-field" style={inputStyle} placeholder="08xxxxxxxxxx" value={form.whatsapp} onChange={e => setForm({ ...form, whatsapp: e.target.value })} /></div>
            <div><label style={labelStyle}>Kode sumber</label><select className="select-field" style={inputStyle} value={form.source_code} onChange={e => { const source = campaignSources.find(s => s.code === e.target.value); setForm({ ...form, source_code: e.target.value, platform: source?.platform || form.platform }); }}>{campaignSources.map(s => <option key={s.code} value={s.code}>{s.code} — {s.platform}</option>)}<option value="DIRECT">DIRECT</option></select></div>
            <div><label style={labelStyle}>Jenjang</label><select className="select-field" style={inputStyle} value={form.education_level} onChange={e => setForm({ ...form, education_level: e.target.value })}><option value="">Belum tahu</option>{['SD','SMP','SMA','SMK','Lainnya'].map(v => <option key={v}>{v}</option>)}</select></div>
            <div><label style={labelStyle}>Peran</label><select className="select-field" style={inputStyle} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}><option value="">Belum tahu</option><option value="wali_kelas">Wali kelas</option><option value="guru_mapel">Guru mapel</option><option value="keduanya">Keduanya</option><option value="lainnya">Lainnya</option></select></div>
            <div><label style={labelStyle}>Jumlah kelas</label><input type="number" min="0" className="input-field" style={inputStyle} value={form.class_count} onChange={e => setForm({ ...form, class_count: e.target.value })} /></div>
            <div><label style={labelStyle}>Masalah utama</label><select className="select-field" style={inputStyle} value={form.main_problem} onChange={e => setForm({ ...form, main_problem: e.target.value })}><option value="">Belum tahu</option><option value="presensi">Presensi</option><option value="modul">Modul ajar</option><option value="soal">Soal/ujian</option><option value="aplikasi_sekolah">Aplikasi sekolah</option><option value="lainnya">Lainnya</option></select></div>
            <div><label style={labelStyle}>Status</label><select className="select-field" style={inputStyle} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>{LEAD_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}</select></div>
            <div><label style={labelStyle}>Follow-up berikutnya</label><input type="date" className="input-field" style={inputStyle} value={form.next_follow_up_at} onChange={e => setForm({ ...form, next_follow_up_at: e.target.value })} /></div>
            <div><label style={labelStyle}>Catatan</label><input className="input-field" style={inputStyle} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '14px' }}>
            <button type="button" className="btn-secondary" onClick={resetForm}>Batal</button>
            <button type="submit" className="btn-primary"><CheckCircle2 size={15} /> Simpan Lead</button>
          </div>
        </form>
      )}

      <div className="os-card" style={{ padding: '14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '9px' }}>
          <div style={{ position: 'relative' }}><Search size={15} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-tertiary)' }} /><input className="input-field" style={{ ...inputStyle, paddingLeft: '32px' }} placeholder="Cari nama/WA/catatan" value={query} onChange={e => setQuery(e.target.value)} /></div>
          <select className="select-field" style={inputStyle} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="all">Semua status</option>{LEAD_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
          <select className="select-field" style={inputStyle} value={sourceFilter} onChange={e => setSourceFilter(e.target.value)}><option value="all">Semua sumber</option>{campaignSources.map(s => <option key={s.code} value={s.code}>{s.code}</option>)}</select>
          <select className="select-field" style={inputStyle} value={problemFilter} onChange={e => setProblemFilter(e.target.value)}><option value="all">Semua masalah</option><option value="presensi">Presensi</option><option value="modul">Modul</option><option value="soal">Soal</option><option value="aplikasi_sekolah">Aplikasi sekolah</option></select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', alignItems: 'start' }}>
        <div className="os-card" style={{ padding: '14px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>Daftar Lead ({filtered.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '680px', overflowY: 'auto' }}>
            {filtered.length === 0 && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', padding: '18px', textAlign: 'center' }}>Belum ada lead pada filter ini.</div>}
            {filtered.map(lead => {
              const due = lead.next_follow_up_at && dateKey(lead.next_follow_up_at) <= today && !['purchased','lost','do_not_contact'].includes(lead.status);
              return (
                <button key={lead.id} onClick={() => setSelectedLeadId(lead.id)} className="os-card-elevated" style={{ textAlign: 'left', cursor: 'pointer', borderColor: selectedLead?.id === lead.id ? 'var(--color-revenue)' : due ? 'rgba(245,158,11,.55)' : undefined }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '13px' }}>{lead.name}</strong>
                    <span className="badge badge-planned" style={{ fontSize: '10px' }}>{statusLabel(lead.status)}</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>{lead.whatsapp} • {lead.source_code} • {lead.education_level || '-'} • {lead.main_problem || 'masalah belum tahu'}</div>
                  <div style={{ fontSize: '11px', color: due ? '#FBBF24' : 'var(--text-tertiary)', marginTop: '3px' }}>
                    Masuk {dateKey(lead.created_at)}{lead.next_follow_up_at ? ` • Follow-up ${dateKey(lead.next_follow_up_at)}` : ''}{duplicateNumbers.has(lead.whatsapp) ? ' • Nomor duplikat' : ''}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="os-card" style={{ padding: '16px' }}>
          {!selectedLead ? <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Pilih lead untuk melihat detail dan sequence.</p> : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-primary)' }}>{selectedLead.name}</h2>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{selectedLead.whatsapp} • {selectedLead.source_code} • {selectedLead.platform || '-'}</p>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn-secondary" style={{ padding: '7px' }} onClick={() => startEdit(selectedLead)} title="Edit"><Pencil size={14} /></button>
                  <button className="btn-secondary" style={{ padding: '7px', color: '#F87171' }} onClick={() => { if (window.confirm(`Hapus lead ${selectedLead.name}?`)) deleteLead(selectedLead.id); }} title="Hapus"><Trash2 size={14} /></button>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px', margin: '14px 0' }}>
                <div className="os-card-elevated">Jenjang/peran<br /><strong style={{ color: 'var(--text-primary)' }}>{selectedLead.education_level || '-'} / {selectedLead.role || '-'}</strong></div>
                <div className="os-card-elevated">Kelas/masalah<br /><strong style={{ color: 'var(--text-primary)' }}>{selectedLead.class_count ?? '-'} / {selectedLead.main_problem || '-'}</strong></div>
                <div className="os-card-elevated">Status<br /><strong style={{ color: 'var(--color-revenue)' }}>{statusLabel(selectedLead.status)}</strong></div>
                <div className="os-card-elevated">Pembelian<br /><strong style={{ color: 'var(--text-primary)' }}>{selectedLead.purchase_amount ? formatRp(selectedLead.purchase_amount) : '-'}</strong></div>
              </div>
              {selectedLead.notes && <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{selectedLead.notes}</p>}
              <label style={labelStyle}>Ubah status</label>
              <select className="select-field" style={{ ...inputStyle, marginBottom: '10px' }} value={selectedLead.status} onChange={e => changeStatus(selectedLead, e.target.value)}>
                {LEAD_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <a className="btn-primary" href={`https://wa.me/${normalizeWhatsapp(selectedLead.whatsapp)}`} target="_blank" rel="noreferrer" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none', marginBottom: '16px' }}>
                <MessageSquare size={15} /> Buka WhatsApp Lead
              </a>
              <h3 style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>Salin Sequence Presensi</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {funnelTemplates.map(template => (
                  <button key={template.id || template.stage} className="btn-secondary" onClick={() => copyTemplate(template)} style={{ justifyContent: 'space-between', fontSize: '12px', textAlign: 'left' }}>
                    <span>{template.title}</span><Copy size={14} />
                  </button>
                ))}
              </div>
              <h3 style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-primary)', margin: '16px 0 8px' }}>Riwayat</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                {leadActivities.filter(a => a.lead_id === selectedLead.id).slice(0, 12).map(activity => (
                  <div key={activity.id} className="os-card-elevated">{dateKey(activity.created_at)} — {activity.note || activity.activity_type}</div>
                ))}
                {leadActivities.filter(a => a.lead_id === selectedLead.id).length === 0 && <span>Belum ada riwayat.</span>}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
