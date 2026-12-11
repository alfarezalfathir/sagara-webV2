# Sagara Itenas Web v2

Website profil dan panel manajemen konten untuk Tim ROV Sagara Institut Teknologi Nasional (ITENAS) Bandung. Proyek ini menampilkan profil tim, model 3D wahana ROV, daftar armada, struktur divisi, dokumentasi kegiatan, serta halaman admin terhubung Supabase.

## Teknologi

- Framework: Next.js 16 (App Router), React 19, TypeScript 5
- Styling: Tailwind CSS v4
- Animasi dan Scroll: GSAP (ScrollTrigger), Lenis, Framer Motion
- Visual 3D: Three.js, React Three Fiber, Drei
- Backend dan Storage: Supabase (Auth, PostgreSQL, Storage)
- Ikon: Lucide React

## Daftar Halaman

- `/` : Halaman utama (pembuka, ringkasan profil dan riset ROV, portal galeri 3D, ringkasan divisi, kemitraan)
- `/about` : Profil tim, asal nama, filosofi, visi, dan misi
- `/garage` : Ringkasan laboratorium dan akses model 3D maupun daftar armada
- `/garage/rov-3d` : Visualisasi interaktif 3D ROV twin-pontoon
- `/garage/fleet` : Daftar generasi dan spesifikasi teknis wahana ROV
- `/team` : Direktori anggota dan filter divisi
- `/activities` : Galeri dokumentasi kegiatan dan filter kategori
- `/contact` : Alamat kampus, koordinat lab, dan formulir kontak
- `/sponsor` : Informasi skema kemitraan dan sponsor
- `/admin` : Dashboard manajemen Hero, Armada ROV, Anggota Tim, dan Galeri (login via `/admin/login`)

## Struktur Folder

```text
app/                Halaman Next.js App Router dan CSS global
components/
  admin/            Tab manajemen armada ROV dan anggota tim
  brand/            Komponen logo SVG Sagara
  home/             Section khusus halaman utama
  layout/           Kerangka situs, navbar, footer, preloader, pembuka halaman
  rov/              Scene 3D Three.js, model ROV, dan partikel gelembung
  sections/         Section konten untuk halaman about, fleet, team, dan rov-3d
  ui/               Latar scroll laut, kursor kustom, smooth scroll, utilitas UI
lib/
  i18n/             Kamus dwibahasa (Inggris utama & Indonesia) dan hook bahasa
  supabase/         Inisialisasi klien Supabase dan fungsi baca/tulis database
  fallback-data.ts  Data cadangan saat aplikasi berjalan tanpa koneksi Supabase
  types.ts          Definisi tipe data TypeScript
public/images/      Aset gambar latar dan fallback dokumentasi
supabase/           Skema tabel SQL dan kebijakan akses (RLS)
```

## Konfigurasi Supabase

Buat file `.env.local` pada root folder `sagara-itenas-v2` dengan isi berikut:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Struktur tabel dan kebijakan akses tersedia di `supabase/schema.sql` untuk empat tabel utama: `site_content`, `vehicles`, `team_members`, dan `gallery_posts`.

## Menjalankan Proyek

```powershell
npm install
npm run dev
```

Buka `http://localhost:3000` di browser. Untuk pengecekan kode sebelum build produksi:

```powershell
npm run lint
npx tsc --noEmit
npm run build
```
