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

// Baseline nyata 30 hari terakhir, dilaporkan user 2026-12-24.
// ModulAjar Rp0, BuatSoal Rp0, GASPro Rp118.200 (3 transaksi pemilik Gems),
// kelas/produk lain Rp0, pelatihan vibecoding SMPN 1 Parengan Rp1.200.000,
// biaya ±Rp500.000/bulan. Piutang IsiLaguKu + TU SMANCAR ±Rp1.500.000 belum dibayar.
export const BASELINE_300K = {
  recorded_date: '2026-12-24',
  period_label: '30 hari terakhir per 24 Des 2026',
  gross_30d: 1318200,
  cost_30d: 500000,
  net_30d: 818200,
  net_per_day: 27273,
  receivable: 1500000,
  ladder: [
    { id: 'tangga-100k', label: 'Tangga 1 — 100K/hari', net_per_day: 100000, net_30d: 3000000 },
    { id: 'tangga-200k', label: 'Tangga 2 — 200K/hari', net_per_day: 200000, net_30d: 6000000 },
    { id: 'tangga-300k', label: 'Tangga 3 — 300K/hari', net_per_day: 300000, net_30d: 9000000 }
  ],
  note: 'Produk dan konten bukan bottleneck. Distribusi yang putus: grup dingin, lead baru tidak masuk, pintu tangkap lead belum dibuka. Sumber uang terbesar saat ini layanan offline (pelatihan sekolah).'
};

// Sprint tangga pertama: dari baseline ±Rp27 ribu/hari menuju ritme 100K/hari.
// Target sprint adalah kas bersih yang benar-benar masuk selama 14 hari,
// bukan janji rolling 30 hari langsung tercapai.
export const SPRINT_100K = {
  id: 'sprint-100k-des-2026',
  title: 'Sprint 14 Hari Tangga 100K/Hari',
  start_date: '2026-12-25',
  end_date: '2027-01-07',
  target_net: 1400000,
  target_leads: 50,
  target_installs: 10,
  target_transactions: 5,
  focus: 'Buka pintu lead, cairkan piutang Rp1,5 juta, jadwalkan satu pelatihan berikutnya, dan buktikan transaksi produk pertama dari lead/affiliator.',
  money_paths: [
    { label: 'Piutang IsiLaguKu + TU SMANCAR', amount: 1500000 },
    { label: 'Satu pelatihan sekolah berikutnya', amount: 1200000 },
    { label: '5 transaksi produk Rp149.000', amount: 745000 },
    { label: '3 transaksi GASPro Rp197.000', amount: 591000 }
  ],
  actions: [
    { date: '2026-12-25', title: 'Konten Presensi pertama', action: 'Pintu lead lulus 24 Des malam dan IsiLaguKu cair Rp1 juta. Posting konten Presensi hook rekap akhir bulan dengan CTA pakhusnulos.pages.dev/presensi-kelas?src=TT-PRES-01, balas komentar hari yang sama, sambut lead dengan sequence Hari 0.' },
    { date: '2026-12-26', title: 'Serah terima IsiLaguKu (lunas)', action: 'Pembayaran Rp1 juta cair 24 Des malam. Kirim update dan panduan ke client, konfirmasi aktivasi berjalan, minta testimoni/referral satu client berikutnya.' },
    { date: '2026-12-27', title: 'Serah terima + tagih TU SMANCAR', action: 'Kirim panduan PDF ke client TU SMANCAR, pastikan Admin TU bisa menambah pengguna dari HP, lalu tagih pembayaran. Catat hasilnya di Catat Cuan bila cair.' },
    { date: '2026-12-28', title: 'Affiliator + konten Presensi kedua', action: 'Kirim marketing kit fresh ke grup affiliator dan minta posting pertama minggu ini. Posting hook Presensi kedua berkode sumber lain, bandingkan lead per kanal.' },
    { date: '2026-12-29', title: 'Pipeline pelatihan sekolah', action: 'Minta referral dari SMPN 1 Parengan dan tawarkan pelatihan vibecoding/AI ke 5 sekolah lain. Target: satu jadwal atau satu penawaran tertulis terkirim.' },
    { date: '2026-12-30', title: 'Pendampingan instalasi lead', action: 'Balas semua lead, bantu instalasi Presensi sampai presensi pertama, catat titik berhenti terbesar di Lead Funnel.' },
    { date: '2026-12-31', title: 'Audit tengah sprint', action: 'Hitung kas masuk, lead, instalasi, dan status piutang. Catat semua revenue di OS. Perbaiki satu langkah terlemah, jangan tambah proyek baru.' },
    { date: '2027-01-01', title: 'Konten GASPro awal tahun', action: 'Posting angle aplikasi pertama di 2027 dengan CTA grup GASPro. Follow-up lead Presensi yang belum masuk grup.' },
    { date: '2027-01-02', title: 'Offer tersegmentasi', action: 'Kirim offer MODUL atau SOAL hanya ke lead sesuai masalah utamanya. Target transaksi produk pertama dari funnel.' },
    { date: '2027-01-03', title: 'Affiliator push kedua', action: 'Umumkan progres/leaderboard affiliator, kirim flyer angle baru dari template Canva, minta posting kedua.' },
    { date: '2027-01-04', title: 'Follow-up pelatihan + NGOPI AI', action: 'Follow-up 5 sekolah yang ditawari pelatihan. Tawarkan NGOPI AI ke kontak guru yang paling hangat.' },
    { date: '2027-01-05', title: 'Konten Presensi kedua', action: 'Posting hook Presensi berbeda (rekap akhir bulan/Semua Hadir) ke leadmagnet berkode sumber lain, bandingkan lead per sumber.' },
    { date: '2027-01-06', title: 'Follow-up uang belum cair', action: 'Follow-up piutang dan offer yang belum dibalas. Tidak ada diskon massal; kejelasan nominal dan tenggat saja.' },
    { date: '2027-01-07', title: 'Audit sprint 100K', action: 'Hitung kas bersih masuk 14 hari, lead, instalasi, transaksi, dan sumbernya. Putuskan: lanjut tangga 100K sebulan penuh atau perbaiki jalur terlemah dulu.' }
  ]
};

// Mode fokus sprint: target dan menu lain dikesampingkan sampai sprint selesai.
// Data lama tidak dihapus; cukup disembunyikan dari navigasi dan dashboard.
// Matikan dengan active: false setelah audit sprint 7 Januari 2027.
export const SPRINT_FOCUS = {
  active: true,
  until: '2027-01-07',
  hidden_views: ['calendar', 'daily_social', 'youtube', 'sumber_belajar', 'simulator'],
  note: 'Target lain (Master Calendar 91D, roadmap 13 pekan, Daily Social, YouTube Command, Sumber Belajar, Revenue Simulator) dikesampingkan sampai 7 Jan 2027. Fokus tunggal: Sprint 14 Hari Tangga 100K/Hari.'
};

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
  const sprint100kAction = SPRINT_100K.actions.find(item => item.date === dateStr);
  if (sprint100kAction) {
    return { type: 'sprint', period: SPRINT_100K, ...sprint100kAction };
  }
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
