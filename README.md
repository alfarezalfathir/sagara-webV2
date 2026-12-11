# Sagara Itenas v2 — Tim ROV Institut Teknologi Nasional Bandung

Website resmi dan CMS internal **Tim ROV Sagara Itenas Bandung** (*"Menjelajah Kedalaman, Membangun Masa Depan"*).

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Animasi & Scroll:** GSAP ScrollTrigger + Lenis Smooth Scroll + Framer Motion
- **3D Digital Twin:** Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`)
- **Backend as a Service:** Supabase (Auth, Postgres, Storage)

## Struktur Folder

```text
app/
  about/            Halaman profil & monograf filosofi tim
  activities/       Arsip dokumentasi misi & kategori galeri
  admin/            CMS internal (Hero, Armada ROV, Tim, Galeri) & login
  contact/          Informasi laboratorium ITENAS & form kontak
  garage/           Ringkasan riset, model 3D ROV, & spesifikasi armada
  sponsor/          Skema kemitraan & sponsorship
  team/             Direktori anggota & divisi tim
components/
  admin/            Tab manajemen Armada & Anggota Tim
  brand/            Logo SVG resmi Sagara Itenas
  home/             Seluruh section khusus halaman utama (Hero, Summary, DIVE, Closing)
  layout/           SiteShell, PageOpeningStage, Navbar, Footer, Preloader, DepthMeter
  rov/              Komponen 3D ROV, partikel gelembung, & spesifikasi
  sections/         Section konten tiap sub-halaman (Filosofi, 3D ROV, Armada, Tim)
  ui/               OceanScrollEnvironment, CustomCursor, SmoothScroll, MagneticButton, RevealText
lib/
  supabase/         Klien Supabase & query/mutasi database adaptif
  fallback-data.ts  Data cadangan saat offline / belum terhubung
  types.ts          Definisi tipe TypeScript
public/images/      Aset visual laut & fallback dokumentasi
supabase/           Skema tabel SQL & policy RLS
```

## Menjalankan Lokal

1. Pastikan file `.env.local` berisi kredensial Supabase:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

2. Jalankan perintah berikut:

   ```powershell
   npm install
   npm run dev
   ```

3. Buka `http://localhost:3000` (atau `/admin` untuk dashboard CMS).
