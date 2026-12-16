-- ============================================================
-- MIGRATION 004: KUNCI TABEL INTERNAL KE AUTHENTICATED SAJA
-- JANGAN jalankan sebelum urutan ini selesai:
-- 1. Buat satu akun admin di Supabase Auth.
-- 2. Matikan public signup / user registration.
-- 3. Deploy frontend yang sudah punya layar login.
-- 4. Uji login admin berhasil.
-- 5. Jalankan migration 003 dan uji landing page insert lead.
-- 6. Baru jalankan migration 004 ini.
-- Setelah 004, mode transisi tanpa login tidak bisa membaca data internal.
-- ============================================================

DO $$
DECLARE
  t TEXT;
  p RECORD;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'system_config','hero_products','product_variants','revenue_phases',
    'weekly_clusters','master_calendar','daily_product_content','sumber_belajar',
    'youtube_schedule','wa_distribution_playbook','kpi_metrics','daily_sales_logs',
    'platforms','user_settings','user_xp','user_badges','revenue_sources',
    'daily_logs','content_calendar','focus_sessions','goals'
  ]
  LOOP
    IF to_regclass('public.' || t) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);

      -- Hapus semua policy lama pada tabel internal ini, termasuk public FOR ALL.
      FOR p IN
        SELECT policyname
        FROM pg_policies
        WHERE schemaname = 'public' AND tablename = t
      LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', p.policyname, t);
      END LOOP;

      EXECUTE format(
        'CREATE POLICY %I ON public.%I FOR ALL TO authenticated USING (auth.role() = ''authenticated'') WITH CHECK (auth.role() = ''authenticated'')',
        t || ' authenticated all', t
      );
    END IF;
  END LOOP;
END $$;

-- Catatan: tabel leads sengaja tidak disentuh di sini.
-- Policy leads dari migration 003 tetap: anon INSERT-only, authenticated CRUD.
