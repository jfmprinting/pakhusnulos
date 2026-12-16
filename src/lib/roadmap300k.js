export const LEAD_STATUSES = [
  { id: 'new', label: 'Baru' },
  { id: 'contacted', label: 'Dihubungi' },
  { id: 'segmented', label: 'Tersegmentasi' },
  { id: 'group_joined', label: 'Masuk Grup' },
  { id: 'installing', label: 'Sedang Pasang' },
  { id: 'installed', label: 'Presensi Pertama' },
  { id: 'offer_sent', label: 'Offer Terkirim' },
  { id: 'purchased', label: 'Membeli' },
  { id: 'lost', label: 'Tidak Lanjut' },
  { id: 'do_not_contact', label: 'Jangan Dihubungi' }
];

export const DEFAULT_CAMPAIGN_SOURCES = [
  { code: 'TT-PRES-01', platform: 'TikTok', campaign: 'presensi-kelas', content_title: 'Hook rekap akhir bulan' },
  { code: 'IG-PRES-01', platform: 'Instagram', campaign: 'presensi-kelas', content_title: 'Carousel Presensi Kelas' },
  { code: 'TH-PRES-01', platform: 'Threads', campaign: 'presensi-kelas', content_title: 'Utas Presensi Kelas' },
  { code: 'FB-PRES-01', platform: 'Facebook', campaign: 'presensi-kelas', content_title: 'Posting grup Facebook guru' },
  { code: 'YT-PRES-01', platform: 'YouTube Shorts', campaign: 'presensi-kelas', content_title: 'Shorts demo Presensi Kelas' },
  { code: 'WA-PRES-01', platform: 'WhatsApp', campaign: 'presensi-kelas', content_title: 'Status/broadcast WA relevan' }
];

export const DEFAULT_FUNNEL_TEMPLATES = [
  { id: 'local-day-0', campaign: 'presensi-kelas', stage: 'day_0', title: 'Hari 0 — Sambutan dan salin Spreadsheet', sort_order: 1, body: 'Selamat datang, {{nama}}. Target kita hari ini cukup sampai melihat contoh tampilan dan menyalin Spreadsheet Presensi Kelas.\n\nDemo: https://presensi-kelas-3rf.pages.dev/\nAmbil aplikasi dan panduannya: https://pakhusnul.id/github-repos\n\nKalau sudah menyalin, balas SUDAH SALIN. Kalau berhenti, kirim screenshot langkah terakhirnya.' },
  { id: 'local-day-1', campaign: 'presensi-kelas', stage: 'day_1', title: 'Hari 1 — Deploy dan hubungkan', sort_order: 2, body: 'Hari ini kita selesaikan langkah teknisnya sekali saja: deploy Apps Script, salin URL berakhiran /exec, lalu hubungkan URL dan PIN ke halaman aplikasi.\n\nJangan kirim URL deployment dan PIN ke grup. Cukup kabari TERHUBUNG atau kirim screenshot pesan errornya tanpa menampilkan PIN.' },
  { id: 'local-day-2', campaign: 'presensi-kelas', stage: 'day_2', title: 'Hari 2 — Import dan presensi pertama', sort_order: 3, body: 'Sekarang import nama siswa dari Excel/CSV atau tempel daftar namanya. Setelah itu coba tombol Semua Hadir, ubah satu-dua status, lalu simpan.\n\nKalau berhasil, balas PRESENSI PERTAMA BERHASIL. Dari situ rekap dan dashboardnya mulai terbentuk.' },
  { id: 'local-day-3', campaign: 'presensi-kelas', stage: 'day_3', title: 'Hari 3 — Offer MODUL atau SOAL', sort_order: 4, body: 'Presensi membantu mencatat kehadiran. Pekerjaan berikutnya biasanya tinggal dua: menyiapkan modul ajar atau menyiapkan soal dan ujian.\n\nUntuk masalah modul ajar, saya arahkan ke ModulAjar Online. Untuk masalah soal/ujian, saya arahkan ke BuatSoal Online.\n\nBalas MODUL atau SOAL, nanti saya kirim demo yang sesuai kebutuhan. Tidak perlu mengambil keduanya kalau memang belum butuh.' },
  { id: 'local-day-7', campaign: 'presensi-kelas', stage: 'day_7', title: 'Hari 7 — Hasil dan referral', sort_order: 5, body: 'Sudah seminggu sejak mulai Presensi Kelas. Bagian mana yang paling membantu, dan kendala apa yang masih muncul?\n\nKalau bermanfaat, silakan bagikan ke satu rekan guru yang masih merekap presensi manual. Ajak beliau komentar PRESENSI pada konten aslinya supaya panduan dan grupnya tetap terhubung.' },
  { id: 'local-objection-install', campaign: 'presensi-kelas', stage: 'objection_install', title: 'Keberatan — Pemasangan terasa ribet', sort_order: 6, body: 'Ada satu langkah teknis di awal: menyalin Spreadsheet dan deploy Apps Script sekali. Setelah terhubung, pemakaian hariannya tinggal buka dari HP dan tap status siswa. Di grup ada panduan klik-per-klik dan bisa tanya kalau berhenti di tengah.' },
  { id: 'local-objection-security', campaign: 'presensi-kelas', stage: 'objection_security', title: 'Keberatan — Keamanan data', sort_order: 7, body: 'Data presensi berada di Spreadsheet milik Bapak/Ibu sendiri, bukan di server saya. Aplikasi dilindungi PIN dan tidak meminta NISN atau NIK. URL deployment dan PIN jangan dibagikan ke orang lain.' },
  { id: 'local-objection-classes', campaign: 'presensi-kelas', stage: 'objection_classes', title: 'Keberatan — Mengajar banyak kelas', sort_order: 8, body: 'Satu salinan dipakai untuk satu kelas/mapel supaya datanya rapi. Untuk kelas lain, buat salinan terpisah. Kita selesaikan kelas pertama dulu, setelah itu salinan berikutnya jauh lebih mudah.' }
];

export const SPRINT_300K = {
  id: 'sprint-validasi-des-2026',
  title: 'Sprint Validasi Lead Presensi Kelas',
  start_date: '2026-12-18',
  end_date: '2026-12-31',
  target_net: 4200000,
  target_leads: 200,
  focus: 'Buktikan satu jalur konten menghasilkan lead baru, instalasi berhasil, dan pembeli pertama.',
  actions: [
    { date: '2026-12-18', title: 'Gerbang teknis', action: 'Pastikan template Presensi v1.4.0 dan uji salin/deploy akun Google lain di HP. Isi link grup dan nomor WA admin.' },
    { date: '2026-12-19', title: 'Pasang jalur lead', action: 'Publish landing page leadmagnet setelah gerbang lolos, uji form dan kode sumber.' },
    { date: '2026-12-20', title: 'Konten pertama', action: 'Posting carousel dan Threads dengan CTA PRESENSI, balas semua lead pada hari yang sama.' },
    { date: '2026-12-21', title: 'Demo rekap', action: 'Posting video hook rekap akhir bulan, arahkan ke landing page berkode TT-PRES-01.' },
    { date: '2026-12-22', title: 'Pendampingan instalasi', action: 'Sesi tanya-jawab pemasangan untuk lead baru, catat titik berhenti terbesar.' },
    { date: '2026-12-23', title: 'Demo Semua Hadir', action: 'Posting hook Semua Hadir dan follow-up lead yang belum masuk grup.' },
    { date: '2026-12-24', title: 'Review funnel', action: 'Hitung lead, masuk grup, instalasi, dan drop-off. Perbaiki satu langkah terlemah.' },
    { date: '2026-12-25', title: 'Konten data sendiri', action: 'Posting hook data di Spreadsheet sendiri, segmentasikan masalah MODUL/SOAL.' },
    { date: '2026-12-26', title: 'Demo import Excel', action: 'Posting hook import nama siswa dan bantu lead yang belum presensi pertama.' },
    { date: '2026-12-27', title: 'Showcase hasil', action: 'Tampilkan lead yang berhasil dengan izin, minta referral satu rekan guru.' },
    { date: '2026-12-28', title: 'Offer tersegmentasi', action: 'Kirim offer MODUL atau SOAL hanya sesuai masalah utama lead.' },
    { date: '2026-12-29', title: 'Follow-up instalasi', action: 'Hubungi lead installing yang berhenti lebih dari dua hari.' },
    { date: '2026-12-30', title: 'Konten siswa perhatian', action: 'Posting dashboard siswa perhatian dan CTA PRESENSI.' },
    { date: '2026-12-31', title: 'Audit sprint', action: 'Hitung lead, conversion, pembeli baru, repeat, dan net. Tentukan sumber yang digandakan Januari.' }
  ]
};

const week = (week_number, start_date, end_date, phase, focus, lead_focus, offer, wa_action, target_leads) => ({
  week_number,
  start_date,
  end_date,
  phase,
  focus,
  lead_focus,
  offer,
  wa_action,
  target_leads,
  target_net: 2100000
});

export const ROADMAP_300K_WEEKS = [
  week(1, '2027-01-04', '2027-01-10', 1, 'Buktikan pintu Presensi', 'Carousel + demo rekap akhir bulan', 'Offer MODUL/SOAL tersegmentasi', 'Sambutan, segmentasi, pendampingan Hari 0-3', 100),
  week(2, '2027-01-11', '2027-01-17', 1, 'Perbaiki drop-off instalasi', 'Demo Semua Hadir dan import Excel', 'Demo hero sesuai masalah', 'Sesi instalasi dan follow-up berhenti', 125),
  week(3, '2027-01-18', '2027-01-24', 1, 'Bukti hasil lead pertama', 'Showcase presensi pertama dan dashboard', 'Harga normal + bonus panduan', 'Minta testimoni dan referral', 150),
  week(4, '2027-01-25', '2027-01-31', 1, 'Audit conversion pertama', 'Gandakan sumber lead terbaik', 'Offer hero pemenang', 'Review sequence dan keberatan', 175),
  week(5, '2027-02-01', '2027-02-07', 2, 'Scale konten pemenang', 'Ulangi hook pemenang dengan contoh baru', 'Bundle relevan, bukan diskon massal', 'Pendampingan lead baru', 200),
  week(6, '2027-02-08', '2027-02-14', 2, 'Aplikasi gratis kedua', 'Pintu lead aplikasi guru berikutnya', 'Cross-sell berdasarkan masalah', 'Onboarding aplikasi baru', 200),
  week(7, '2027-02-15', '2027-02-21', 2, 'Kelas implementasi', 'Konten workflow guru dan hasil kelas', 'Kelas Vibe Coding/Video Pendek', 'Tanya kebutuhan implementasi', 225),
  week(8, '2027-02-22', '2027-02-28', 2, 'Audit bauran revenue', 'Sumber lead dengan pembeli terbanyak', 'Hero + pendamping + layanan', 'Referral repeat buyer', 225),
  week(9, '2027-03-01', '2027-03-07', 3, 'Layanan bernilai tinggi', 'Konten otoritas training/custom', 'NGOPI AI/training/custom terbatas', 'Inquiry tersegmentasi, bukan broadcast', 250),
  week(10, '2027-03-08', '2027-03-14', 3, 'Stabilkan lantai 300K', 'Lead magnet pemenang', 'Offer pemenang harga normal', 'Follow-up offer belum dibalas', 250),
  week(11, '2027-03-15', '2027-03-21', 3, 'Referral dan affiliate', 'Bukti pembeli baru dan repeat sehat', 'Affiliate untuk pembeli puas', 'Rekrut testimoni/referral', 275),
  week(12, '2027-03-22', '2027-03-28', 3, 'Siapkan musim berikutnya', 'Aplikasi gratis/lead magnet baru', 'Pre-order kelas/layanan relevan', 'Survei kebutuhan lead', 275),
  week(13, '2027-03-29', '2027-04-04', 3, 'Audit 91 hari', 'Pilih 1-2 mesin lead untuk scale', 'Tetapkan bauran revenue berikutnya', 'Hentikan aktivitas tanpa lead/sales', 300)
];

export function getRoadmapAction(dateStr) {
  if (!dateStr) return null;
  const sprintAction = SPRINT_300K.actions.find(item => item.date === dateStr);
  if (sprintAction) {
    return { type: 'sprint', period: SPRINT_300K, ...sprintAction };
  }
  const currentWeek = ROADMAP_300K_WEEKS.find(item => dateStr >= item.start_date && dateStr <= item.end_date);
  if (currentWeek) {
    return {
      type: 'roadmap',
      period: currentWeek,
      date: dateStr,
      title: `Pekan ${currentWeek.week_number}: ${currentWeek.focus}`,
      action: `${currentWeek.lead_focus}. ${currentWeek.wa_action}. Offer: ${currentWeek.offer}.`
    };
  }
  return null;
}

export function normalizeWhatsapp(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}
