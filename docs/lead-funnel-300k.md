# Lead Funnel & Roadmap 300K — Panduan Setup

## Tujuan

Pak Husnul OS memakai target lantai **Rp300.000 bersih/hari** sebagai rolling 30 hari (**Rp9.000.000/30 hari**). Bottleneck utama adalah lead guru baru. Grup lama sudah jenuh oleh edukasi, freebies, dan promo berulang, sehingga funnel pertama adalah Presensi Kelas ke grup untuk lead baru.

## Urutan setup yang aman

1. Backup/export data Supabase dan catat commit repo yang sedang live.
2. Di Supabase Auth, buat satu akun admin Pak Husnul.
3. Matikan public signup/user registration. Policy `authenticated` mengasumsikan hanya admin yang bisa membuat akun.
4. Deploy frontend versi ini.
5. Uji login admin. Mode transisi hanya jembatan sebelum langkah ini selesai.
6. Jalankan `migrations/003_lead_funnel_roadmap_300k.sql` di Supabase SQL Editor.
7. Refresh OS, login admin, pastikan menu Lead Funnel menunjukkan **Data: Supabase**.
8. Uji landing page mengirim satu lead uji.
9. Pastikan lead uji muncul di OS.
10. Uji anon tidak bisa membaca tabel `leads` dan tabel internal.
11. Jalankan `migrations/004_lock_internal_tables_authenticated.sql`.
12. Logout dan pastikan mode transisi tidak lagi bisa membaca data internal.
13. Login lagi sebagai admin dan uji CRUD lead, Catat Cuan, dashboard, dan WA Station.

Jangan menjalankan migration 004 sebelum akun admin dan login terbukti bekerja.

## Migration 003

Membuat:

- `leads`
- `lead_activities`
- `campaign_sources`
- `funnel_templates`

Keamanan:

- Anon hanya boleh INSERT lead baru berstatus `new`.
- Anon tidak boleh SELECT, UPDATE, atau DELETE lead.
- Authenticated admin boleh CRUD semua tabel funnel.
- Seed kode sumber TT/IG/TH/FB/YT/WA-PRES-01.
- Seed sequence Hari 0, 1, 2, 3, 7 dan balasan keberatan.
- Target lama diubah menjadi 300.000/hari dan 9.000.000/30 hari bila tabel/kolom tersedia.
- Kolom `roadmap_version` ditambahkan secara aditif ke tabel roadmap lama.

## Migration 004

Menghapus policy publik lama pada tabel internal dan menggantinya dengan policy authenticated saja. Tabel `leads` tidak disentuh agar landing page tetap bisa INSERT.

## Landing page leadmagnet

Landing page adalah satu file HTML untuk HTML Pages pakhusnul.id slug `leadmagnet`.

Konfigurasi yang harus diisi sebelum publish:

- Link grup tujuan lead baru.
- Nomor WA admin bila CTA keyword dipakai.
- Supabase URL dan anon/publishable key proyek Pak Husnul OS.
- Pastikan tidak ada service role key atau password admin di HTML.

URL berkode sumber:

```text
https://pakhusnul.id/leadmagnet?src=TT-PRES-01
https://pakhusnul.id/leadmagnet?src=IG-PRES-01
https://pakhusnul.id/leadmagnet?src=TH-PRES-01
https://pakhusnul.id/leadmagnet?src=FB-PRES-01
https://pakhusnul.id/leadmagnet?src=YT-PRES-01
https://pakhusnul.id/leadmagnet?src=WA-PRES-01
```

Form mengirim nama, WhatsApp ternormalisasi `62...`, kode sumber, platform, jenjang, peran, jumlah kelas, masalah utama, persetujuan, dan metadata UTM non-sensitif.

## Gerbang Presensi Kelas

Sebelum traffic diperbesar:

- Template Spreadsheet induk berisi Code.gs + Index.html v1.4.0.
- Salin template diuji dari akun Google lain.
- Deploy Apps Script dari salinan itu berhasil.
- Frontend terbuka di HP.
- Import siswa, presensi, dashboard, dan cetak rekap lolos dari salinan akun lain.

## Uji RLS minimum

Dengan anon key dari luar sesi admin:

- INSERT lead baru berstatus `new`: berhasil.
- SELECT `leads`: gagal/kosong karena policy.
- UPDATE/DELETE `leads`: gagal.
- SELECT tabel internal setelah migration 004: gagal/kosong karena policy.

Dengan sesi admin:

- SELECT/INSERT/UPDATE/DELETE lead: berhasil.
- Baca dashboard, revenue, kalender, dan WA Station: berhasil.
- Catat transaksi dengan lead terpilih mengubah lead menjadi `purchased`.

## Mode transisi

Tombol **Lanjut Mode Transisi** hanya untuk masa sebelum akun admin dan migration 004 siap. Mode ini ditandai di sidebar. Setelah migration 004, mode transisi tidak dapat membaca data internal dan lead akan jatuh ke penyimpanan lokal browser bila tabel tidak bisa diakses.

Lead lokal tidak otomatis berpindah ke Supabase. Ekspor CSV dari Lead Funnel sebelum berganti browser/perangkat bila masih memakai mode lokal.
