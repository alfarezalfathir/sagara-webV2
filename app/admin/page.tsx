"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  LayoutTemplate,
  LogOut,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { DEFAULT_HERO_CONTENT } from "@/lib/fallback-data";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  deleteGalleryPost,
  fetchGalleryPosts,
  fetchHeroContent,
  updateHeroContent,
  uploadGalleryPost,
} from "@/lib/supabase/data";
import type {
  GalleryPost,
  HeroContent,
  SiteContentSchemaMode,
} from "@/lib/types";

type AdminTab = "hero" | "gallery";

const CATEGORY_PRESETS = ["Competition", "Pool Test", "Fabrication", "Team"];

export default function AdminDashboardPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [authStatus, setAuthStatus] = useState<
    "checking" | "authenticated" | "unauthenticated"
  >("checking");
  const [userEmail, setUserEmail] = useState<string>("");
  const [activeTab, setActiveTab] = useState<AdminTab>("hero");

  // Hero state
  const [heroForm, setHeroForm] = useState<HeroContent>(DEFAULT_HERO_CONTENT);
  const [heroSchemaMeta, setHeroSchemaMeta] = useState<{
    schemaMode: SiteContentSchemaMode;
    rowId?: string;
    columnNames?: string[];
  }>({ schemaMode: "empty" });
  const [savingHero, setSavingHero] = useState(false);

  // Gallery state
  const [galleryPosts, setGalleryPosts] = useState<GalleryPost[]>([]);
  const [gallerySource, setGallerySource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Pool Test");
  const [uploadCaption, setUploadCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current));
    }, 4500);
  };

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      router.replace("/admin/login");
      return;
    }

    let active = true;

    async function loadAdminData() {
      const [heroRes, galleryRes] = await Promise.all([
        fetchHeroContent(),
        fetchGalleryPosts(),
      ]);
      if (!active) return;

      setHeroForm(heroRes.hero);
      setHeroSchemaMeta({
        schemaMode: heroRes.schemaMode,
        rowId: heroRes.rowId,
        columnNames: heroRes.columnNames,
      });
      setGalleryPosts(galleryRes.posts);
      setGallerySource(galleryRes.source);
    }

    async function verifySession() {
      if (!supabase) return;
      const { data } = await supabase.auth.getSession();
      if (!active) return;

      if (!data.session) {
        setAuthStatus("unauthenticated");
        router.replace("/admin/login");
        return;
      }

      setUserEmail(data.session.user.email ?? "Admin");
      setAuthStatus("authenticated");
      await loadAdminData();
    }

    void verifySession();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        if (!session) {
          setAuthStatus("unauthenticated");
          router.replace("/admin/login");
        } else {
          setUserEmail(session.user.email ?? "Admin");
          setAuthStatus("authenticated");
        }
      }
    );

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace("/admin/login");
  };

  const handleHeroSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingHero(true);
    const result = await updateHeroContent(heroForm, heroSchemaMeta);
    setSavingHero(false);

    if (!result.ok) {
      showToast("error", result.error ?? "Gagal memperbarui konten Hero.");
      return;
    }

    const refreshed = await fetchHeroContent();
    setHeroForm(refreshed.hero);
    setHeroSchemaMeta({
      schemaMode: refreshed.schemaMode,
      rowId: refreshed.rowId,
      columnNames: refreshed.columnNames,
    });
    showToast("success", "Konten Hero berhasil disimpan ke Supabase.");
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (!file) {
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUploadSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) {
      showToast("error", "Pilih file gambar terlebih dahulu.");
      return;
    }
    if (!uploadTitle.trim()) {
      showToast("error", "Judul foto galeri wajib diisi.");
      return;
    }

    setUploading(true);
    const res = await uploadGalleryPost({
      file: selectedFile,
      title: uploadTitle,
      category: uploadCategory,
      caption: uploadCaption,
    });
    setUploading(false);

    if (!res.ok) {
      showToast("error", res.error ?? "Upload gagal.");
      return;
    }

    setUploadTitle("");
    setUploadCaption("");
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    const refreshed = await fetchGalleryPosts();
    setGalleryPosts(refreshed.posts);
    setGallerySource(refreshed.source);
    showToast(
      "success",
      "Foto berhasil diupload ke bucket sagara-images & tabel gallery_posts."
    );
  };

  const handleDeletePost = async (post: GalleryPost) => {
    setDeletingId(post.id);
    const res = await deleteGalleryPost(post);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (!res.ok) {
      showToast("error", res.error ?? "Gagal menghapus foto.");
      return;
    }

    const refreshed = await fetchGalleryPosts();
    setGalleryPosts(refreshed.posts);
    setGallerySource(refreshed.source);
    showToast("success", "Foto galeri dan objek storage berhasil dihapus.");
  };

  if (authStatus !== "authenticated") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040B14] font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE]">
        MEMVERIFIKASI SESI ADMIN...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#040B14] text-[#E6F1F8]">
      {/* Header */}
      <header className="border-b border-[#94D2EB]/15 bg-[#071324]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 bg-[#FF5A1F]" />
            <span className="font-display text-sm font-bold tracking-[0.16em]">
              SAGARA // MISSION CONTROL
            </span>
            <span className="hidden border-l border-[#94D2EB]/20 pl-3 font-mono text-[11px] text-[#22D3EE] sm:inline-block">
              {userEmail}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 border border-[#94D2EB]/25 bg-[#040B14] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E6F1F8] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF5A1F] transition-colors hover:bg-[#FF5A1F] hover:text-[#040B14]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Toast Banner */}
        {toast && (
          <div
            className={`mb-6 flex items-center gap-2.5 border p-4 font-mono text-xs ${
              toast.type === "success"
                ? "border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]"
                : "border-red-400/40 bg-red-500/10 text-red-200"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="mb-8 flex flex-wrap gap-3 border-b border-[#94D2EB]/15 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
              activeTab === "hero"
                ? "border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#040B14]"
                : "border-[#94D2EB]/20 bg-[#071324] text-[#8EA8BD] hover:text-[#E6F1F8]"
            }`}
          >
            <LayoutTemplate className="h-4 w-4" />
            <span>Hero Content Editor</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
              activeTab === "gallery"
                ? "border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#040B14]"
                : "border-[#94D2EB]/20 bg-[#071324] text-[#8EA8BD] hover:text-[#E6F1F8]"
            }`}
          >
            <ImagePlus className="h-4 w-4" />
            <span>Gallery Manager ({galleryPosts.length})</span>
          </button>
        </div>

        {/* Hero Editor Tab */}
        {activeTab === "hero" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleHeroSubmit}
              className="space-y-4 border border-[#94D2EB]/20 bg-[#071324]/80 p-6 lg:col-span-7"
            >
              <div className="border-b border-[#94D2EB]/15 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
                TABLE: site_content // MODE: {heroSchemaMeta.schemaMode}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Badge / Eyebrow
                </label>
                <input
                  type="text"
                  required
                  value={heroForm.badge}
                  onChange={(e) =>
                    setHeroForm((prev) => ({ ...prev, badge: e.target.value }))
                  }
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Hero Title
                </label>
                <input
                  type="text"
                  required
                  value={heroForm.title}
                  onChange={(e) =>
                    setHeroForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  required
                  value={heroForm.subtitle}
                  onChange={(e) =>
                    setHeroForm((prev) => ({
                      ...prev,
                      subtitle: e.target.value,
                    }))
                  }
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Mission Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={heroForm.description}
                  onChange={(e) =>
                    setHeroForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    required
                    value={heroForm.ctaPrimaryLabel}
                    onChange={(e) =>
                      setHeroForm((prev) => ({
                        ...prev,
                        ctaPrimaryLabel: e.target.value,
                      }))
                    }
                    className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                    Secondary CTA Label
                  </label>
                  <input
                    type="text"
                    required
                    value={heroForm.ctaSecondaryLabel}
                    onChange={(e) =>
                      setHeroForm((prev) => ({
                        ...prev,
                        ctaSecondaryLabel: e.target.value,
                      }))
                    }
                    className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingHero}
                className="inline-flex items-center gap-2 bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040B14] transition-colors hover:bg-[#FF7340] disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>{savingHero ? "SAVING..." : "SAVE HERO CONTENT"}</span>
              </button>
            </form>

            {/* Live Hero Preview */}
            <div className="border border-[#94D2EB]/20 bg-[#071324]/50 p-6 lg:col-span-5">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
                LIVE HERO PREVIEW
              </div>
              <div className="border border-[#94D2EB]/15 bg-[#040B14] p-5">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#22D3EE]">
                  {heroForm.badge}
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#E6F1F8]">
                  {heroForm.title}
                </h2>
                <p className="mt-2 font-display text-base text-[#22D3EE]">
                  {heroForm.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#8EA8BD]">
                  {heroForm.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="bg-[#FF5A1F] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase text-[#040B14]">
                    {heroForm.ctaPrimaryLabel}
                  </span>
                  <span className="border border-[#94D2EB]/25 px-3.5 py-2 font-mono text-[11px] uppercase text-[#E6F1F8]">
                    {heroForm.ctaSecondaryLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Gallery Manager Tab */}
        {activeTab === "gallery" && (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Upload Form */}
            <form
              onSubmit={handleUploadSubmit}
              className="space-y-4 border border-[#94D2EB]/20 bg-[#071324]/80 p-6 lg:col-span-5"
            >
              <div className="border-b border-[#94D2EB]/15 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
                UPLOAD TO BUCKET: sagara-images
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Pilih Gambar (Max 5MB)
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full border border-[#94D2EB]/25 bg-[#040B14] px-3 py-2 font-mono text-xs text-[#8EA8BD] file:mr-3 file:border-0 file:bg-[#FF5A1F] file:px-3 file:py-1.5 file:font-mono file:text-[11px] file:font-semibold file:uppercase file:text-[#040B14]"
                />
              </div>

              {previewUrl && (
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#94D2EB]/20 bg-[#040B14]">
                  <Image
                    src={previewUrl}
                    alt="Preview upload"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Judul Dokumentasi
                </label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Contoh: Uji Kolam ROV MK-II"
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Kategori
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {CATEGORY_PRESETS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setUploadCategory(cat)}
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase ${
                        uploadCategory === cat
                          ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]"
                          : "border-[#94D2EB]/20 bg-[#040B14] text-[#8EA8BD]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  Keterangan / Caption
                </label>
                <textarea
                  rows={3}
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  placeholder="Deskripsi singkat kegiatan..."
                  className="w-full border border-[#94D2EB]/25 bg-[#040B14] px-3.5 py-2.5 text-sm text-[#E6F1F8] outline-none focus:border-[#22D3EE]"
                />
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040B14] transition-colors hover:bg-[#FF7340] disabled:opacity-50"
              >
                <Upload className="h-4 w-4" />
                <span>{uploading ? "UPLOADING..." : "UPLOAD GALLERY POST"}</span>
              </button>
            </form>

            {/* Gallery List */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between border border-[#94D2EB]/20 bg-[#071324]/80 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em]">
                <span className="text-[#E6F1F8]">
                  GALLERY POSTS ({galleryPosts.length})
                </span>
                <span className="text-[#22D3EE]">
                  {gallerySource === "supabase"
                    ? "LIVE DATABASE"
                    : "FALLBACK PREVIEW"}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {galleryPosts.map((post) => {
                  const isConfirming = confirmDeleteId === post.id;
                  const isDeleting = deletingId === post.id;
                  const isFallback = gallerySource === "fallback";

                  return (
                    <div
                      key={post.id}
                      className="flex flex-col justify-between border border-[#94D2EB]/20 bg-[#071324]/70"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full bg-[#040B14]">
                          <Image
                            src={post.imageUrl}
                            alt={post.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                          <span className="absolute left-3 top-3 border border-[#94D2EB]/25 bg-[#040B14]/85 px-2 py-0.5 font-mono text-[10px] uppercase text-[#22D3EE]">
                            {post.category}
                          </span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-display text-base font-semibold text-[#E6F1F8]">
                            {post.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs text-[#8EA8BD]">
                            {post.caption}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#94D2EB]/15 px-4 py-3">
                        {isFallback ? (
                          <span className="font-mono text-[10px] uppercase text-[#8EA8BD]">
                            Sample fallback item (upload foto pertama untuk
                            mengelola database)
                          </span>
                        ) : isConfirming ? (
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase text-red-300">
                              Hapus permanen?
                            </span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="border border-[#94D2EB]/25 px-2.5 py-1 font-mono text-[10px] uppercase text-[#8EA8BD]"
                              >
                                Batal
                              </button>
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => handleDeletePost(post)}
                                className="bg-red-500 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-white disabled:opacity-50"
                              >
                                {isDeleting ? "Menghapus..." : "Ya, Hapus"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(post.id)}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-red-300 transition-colors hover:text-red-200"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Hapus Foto</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

