-- ============================================================
-- MIGRATION 003: LEAD FUNNEL + ROADMAP 300K
-- Jalankan manual di Supabase SQL Editor. Idempotent sejauh praktis.
-- Migration ini TIDAK memperketat tabel internal lama.
-- Urutan aman: buat admin Auth + disable signup + deploy login,
-- jalankan 003, uji login/insert landing, baru jalankan 004.
-- ============================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  whatsapp TEXT NOT NULL CHECK (whatsapp ~ '^62[0-9]{8,14}$'),
  source_code TEXT NOT NULL DEFAULT 'DIRECT' CHECK (char_length(source_code) <= 40),
  platform TEXT CHECK (platform IS NULL OR char_length(platform) <= 60),
  campaign TEXT NOT NULL DEFAULT 'presensi-kelas' CHECK (char_length(campaign) <= 80),
  education_level TEXT CHECK (education_level IS NULL OR education_level IN ('SD','SMP','SMA','SMK','Lainnya')),
  role TEXT CHECK (role IS NULL OR role IN ('wali_kelas','guru_mapel','keduanya','lainnya')),
  class_count INT CHECK (class_count IS NULL OR class_count BETWEEN 0 AND 100),
  main_problem TEXT CHECK (main_problem IS NULL OR main_problem IN ('presensi','modul','soal','aplikasi_sekolah','lainnya')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','segmented','group_joined','installing','installed','offer_sent','purchased','lost','do_not_contact')),
  group_joined_at TIMESTAMPTZ,
  install_started_at TIMESTAMPTZ,
  first_attendance_at TIMESTAMPTZ,
  offer_sent TEXT CHECK (offer_sent IS NULL OR offer_sent IN ('modul','soal','layanan','tidak_ada')),
  offer_sent_at TIMESTAMPTZ,
  purchased_product TEXT,
  purchased_at TIMESTAMPTZ,
  purchase_amount NUMERIC(14,2) CHECK (purchase_amount IS NULL OR purchase_amount >= 0),
  customer_type TEXT NOT NULL DEFAULT 'unknown' CHECK (customer_type IN ('new','repeat','unknown')),
  next_follow_up_at TIMESTAMPTZ,
  notes TEXT CHECK (notes IS NULL OR char_length(notes) <= 4000),
  consent_at TIMESTAMPTZ,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS public.lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('status_change','note','sequence_sent','offer_sent','purchase','created','updated')),
  from_status TEXT,
  to_status TEXT,
  note TEXT CHECK (note IS NULL OR char_length(note) <= 4000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.campaign_sources (
  code TEXT PRIMARY KEY CHECK (char_length(code) <= 40),
  platform TEXT NOT NULL,
  campaign TEXT NOT NULL DEFAULT 'presensi-kelas',
  content_title TEXT,
  content_url TEXT,
  published_at TIMESTAMPTZ,
  views INT NOT NULL DEFAULT 0 CHECK (views >= 0),
  comments INT NOT NULL DEFAULT 0 CHECK (comments >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.funnel_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign TEXT NOT NULL DEFAULT 'presensi-kelas',
  stage TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (campaign, stage)
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source_code ON public.leads(source_code);
CREATE INDEX IF NOT EXISTS idx_leads_next_follow_up ON public.leads(next_follow_up_at);
CREATE INDEX IF NOT EXISTS idx_leads_whatsapp_campaign ON public.leads(whatsapp, campaign);
CREATE INDEX IF NOT EXISTS idx_lead_activities_lead_created ON public.lead_activities(lead_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_campaign_sources_campaign ON public.campaign_sources(campaign, is_active);
CREATE INDEX IF NOT EXISTS idx_funnel_templates_campaign_stage ON public.funnel_templates(campaign, sort_order);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.funnel_templates ENABLE ROW LEVEL SECURITY;

-- Landing page publik: hanya INSERT lead baru berstatus new.
DROP POLICY IF EXISTS "leads anon insert only" ON public.leads;
CREATE POLICY "leads anon insert only"
ON public.leads FOR INSERT TO anon
WITH CHECK (
  status = 'new'
  AND customer_type IN ('new','unknown')
  AND purchased_at IS NULL
  AND purchase_amount IS NULL
  AND char_length(trim(name)) BETWEEN 2 AND 120
  AND whatsapp ~ '^62[0-9]{8,14}$'
);

-- Admin terautentikasi: CRUD penuh. Matikan public signup di Supabase Auth
-- dan buat hanya akun admin Pak Husnul sebelum memakai policy ini.
DROP POLICY IF EXISTS "leads authenticated all" ON public.leads;
CREATE POLICY "leads authenticated all"
ON public.leads FOR ALL TO authenticated
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "lead activities authenticated all" ON public.lead_activities;
CREATE POLICY "lead activities authenticated all"
ON public.lead_activities FOR ALL TO authenticated
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "campaign sources authenticated all" ON public.campaign_sources;
CREATE POLICY "campaign sources authenticated all"
ON public.campaign_sources FOR ALL TO authenticated
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "funnel templates authenticated all" ON public.funnel_templates;
CREATE POLICY "funnel templates authenticated all"
ON public.funnel_templates FOR ALL TO authenticated
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

INSERT INTO public.campaign_sources (code, platform, campaign, content_title)
VALUES
  ('TT-PRES-01','TikTok','presensi-kelas','Hook rekap akhir bulan'),
  ('IG-PRES-01','Instagram','presensi-kelas','Carousel Presensi Kelas'),
  ('TH-PRES-01','Threads','presensi-kelas','Utas Presensi Kelas'),
  ('FB-PRES-01','Facebook','presensi-kelas','Posting grup Facebook guru'),
  ('YT-PRES-01','YouTube Shorts','presensi-kelas','Shorts demo Presensi Kelas'),
  ('WA-PRES-01','WhatsApp','presensi-kelas','Status/broadcast WA relevan')
ON CONFLICT (code) DO UPDATE SET
  platform = EXCLUDED.platform,
  campaign = EXCLUDED.campaign,
  content_title = EXCLUDED.content_title,
  updated_at = NOW();

INSERT INTO public.funnel_templates (campaign, stage, title, body, sort_order)
VALUES
  ('presensi-kelas','day_0','Hari 0 — Sambutan dan salin Spreadsheet','Selamat datang, {{nama}}. Target kita hari ini cukup sampai melihat contoh tampilan dan menyalin Spreadsheet Presensi Kelas.' || chr(10) || chr(10) || 'Demo: https://presensi-kelas-3rf.pages.dev/' || chr(10) || 'Ambil aplikasi dan panduannya: https://pakhusnul.id/github-repos' || chr(10) || chr(10) || 'Kalau sudah menyalin, balas SUDAH SALIN. Kalau berhenti, kirim screenshot langkah terakhirnya.',1),
  ('presensi-kelas','day_1','Hari 1 — Deploy dan hubungkan','Hari ini kita selesaikan langkah teknisnya sekali saja: deploy Apps Script, salin URL berakhiran /exec, lalu hubungkan URL dan PIN ke halaman aplikasi.' || chr(10) || chr(10) || 'Jangan kirim URL deployment dan PIN ke grup. Cukup kabari TERHUBUNG atau kirim screenshot pesan errornya tanpa menampilkan PIN.',2),
  ('presensi-kelas','day_2','Hari 2 — Import dan presensi pertama','Sekarang import nama siswa dari Excel/CSV atau tempel daftar namanya. Setelah itu coba tombol Semua Hadir, ubah satu-dua status, lalu simpan.' || chr(10) || chr(10) || 'Kalau berhasil, balas PRESENSI PERTAMA BERHASIL. Dari situ rekap dan dashboardnya mulai terbentuk.',3),
  ('presensi-kelas','day_3','Hari 3 — Offer MODUL atau SOAL','Presensi membantu mencatat kehadiran. Pekerjaan berikutnya biasanya tinggal dua: menyiapkan modul ajar atau menyiapkan soal dan ujian.' || chr(10) || chr(10) || 'Untuk masalah modul ajar, saya arahkan ke ModulAjar Online. Untuk masalah soal/ujian, saya arahkan ke BuatSoal Online.' || chr(10) || chr(10) || 'Balas MODUL atau SOAL, nanti saya kirim demo yang sesuai kebutuhan. Tidak perlu mengambil keduanya kalau memang belum butuh.',4),
  ('presensi-kelas','day_7','Hari 7 — Hasil dan referral','Sudah seminggu sejak mulai Presensi Kelas. Bagian mana yang paling membantu, dan kendala apa yang masih muncul?' || chr(10) || chr(10) || 'Kalau bermanfaat, silakan bagikan ke satu rekan guru yang masih merekap presensi manual. Ajak beliau komentar PRESENSI pada konten aslinya supaya panduan dan grupnya tetap terhubung.',5),
  ('presensi-kelas','objection_install','Keberatan — Pemasangan terasa ribet','Ada satu langkah teknis di awal: menyalin Spreadsheet dan deploy Apps Script sekali. Setelah terhubung, pemakaian hariannya tinggal buka dari HP dan tap status siswa. Di grup ada panduan klik-per-klik dan bisa tanya kalau berhenti di tengah.',6),
  ('presensi-kelas','objection_security','Keberatan — Keamanan data','Data presensi berada di Spreadsheet milik Bapak/Ibu sendiri, bukan di server saya. Aplikasi dilindungi PIN dan tidak meminta NISN atau NIK. URL deployment dan PIN jangan dibagikan ke orang lain.',7),
  ('presensi-kelas','objection_classes','Keberatan — Mengajar banyak kelas','Satu salinan dipakai untuk satu kelas/mapel supaya datanya rapi. Untuk kelas lain, buat salinan terpisah. Kita selesaikan kelas pertama dulu, setelah itu salinan berikutnya jauh lebih mudah.',8)
ON CONFLICT (campaign, stage) DO UPDATE SET
  title = EXCLUDED.title,
  body = EXCLUDED.body,
  sort_order = EXCLUDED.sort_order,
  is_active = TRUE,
  updated_at = NOW();

-- Target 300K rolling 30 hari, hanya bila tabel/kolom lama ada.
DO $$
BEGIN
  IF to_regclass('public.system_config') IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='system_config' AND column_name='target_net_per_day') THEN
      EXECUTE 'UPDATE public.system_config SET target_net_per_day = 300000';
    END IF;
  END IF;

  IF to_regclass('public.user_settings') IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='user_settings' AND column_name='daily_net_target') THEN
      EXECUTE 'UPDATE public.user_settings SET daily_net_target = 300000';
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='user_settings' AND column_name='monthly_net_target') THEN
      EXECUTE 'UPDATE public.user_settings SET monthly_net_target = 9000000';
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='user_settings' AND column_name='weekly_gross_target') THEN
      EXECUTE 'UPDATE public.user_settings SET weekly_gross_target = 2526000';
    END IF;
  END IF;
END $$;

-- Kolom versi roadmap bersifat aditif; data lama tidak dihapus.
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['weekly_clusters','master_calendar','daily_product_content','revenue_phases']
  LOOP
    IF to_regclass('public.' || t) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS roadmap_version TEXT NOT NULL DEFAULT %L', t, 'legacy-500k');
    END IF;
  END LOOP;
END $$;
