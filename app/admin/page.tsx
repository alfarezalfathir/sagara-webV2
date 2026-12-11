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
  Award,
  CheckCircle2,
  Cpu,
  ExternalLink,
  ImagePlus,
  Inbox,
  LayoutTemplate,
  LogOut,
  Pencil,
  Save,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { InboxAdminTab } from "@/components/admin/InboxAdminTab";
import { SponsorsAdminTab } from "@/components/admin/SponsorsAdminTab";
import { TeamAdminTab } from "@/components/admin/TeamAdminTab";
import { VehiclesAdminTab } from "@/components/admin/VehiclesAdminTab";
import { DEFAULT_HERO_CONTENT } from "@/lib/fallback-data";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  deleteGalleryPost,
  fetchContactMessages,
  fetchGalleryPosts,
  fetchHeroContent,
  fetchSponsors,
  fetchTeamMembers,
  fetchVehicles,
  updateGalleryPost,
  updateHeroContent,
  uploadGalleryPost,
} from "@/lib/supabase/data";
import type {
  ContactMessage,
  GalleryPost,
  HeroContent,
  SiteContentSchemaMode,
  Sponsor,
  TeamMember,
  Vehicle,
} from "@/lib/types";

type AdminTab = "hero" | "vehicles" | "team" | "gallery" | "sponsors" | "inbox";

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

  // Vehicles & Team state
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [vehiclesSource, setVehiclesSource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [membersSource, setMembersSource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [sponsorsSource, setSponsorsSource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [messagesReady, setMessagesReady] = useState(true);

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
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [editGalleryTitle, setEditGalleryTitle] = useState("");
  const [editGalleryCategory, setEditGalleryCategory] = useState("");
  const [editGalleryCaption, setEditGalleryCaption] = useState("");
  const [savingGalleryEdit, setSavingGalleryEdit] = useState(false);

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
      const [
        heroRes,
        vehiclesRes,
        membersRes,
        galleryRes,
        sponsorsRes,
        messagesRes,
      ] = await Promise.all([
        fetchHeroContent({ force: true }),
        fetchVehicles({ force: true }),
        fetchTeamMembers({ force: true }),
        fetchGalleryPosts({ force: true }),
        fetchSponsors({ force: true }),
        fetchContactMessages(),
      ]);
      if (!active) return;

      setHeroForm(heroRes.hero);
      setHeroSchemaMeta({
        schemaMode: heroRes.schemaMode,
        rowId: heroRes.rowId,
        columnNames: heroRes.columnNames,
      });
      setVehicles(vehiclesRes.vehicles);
      setVehiclesSource(vehiclesRes.source);
      setMembers(membersRes.members);
      setMembersSource(membersRes.source);
      setGalleryPosts(galleryRes.posts);
      setGallerySource(galleryRes.source);
      setSponsors(sponsorsRes.sponsors);
      setSponsorsSource(sponsorsRes.source);
      setContactMessages(messagesRes.messages);
      setMessagesReady(messagesRes.ready);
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

    const refreshed = await fetchHeroContent({ force: true });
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

    const refreshed = await fetchGalleryPosts({ force: true });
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

    const refreshed = await fetchGalleryPosts({ force: true });
    setGalleryPosts(refreshed.posts);
    setGallerySource(refreshed.source);
    showToast("success", "Foto galeri dan objek storage berhasil dihapus.");
  };

  const refreshVehicles = async () => {
    const res = await fetchVehicles({ force: true });
    setVehicles(res.vehicles);
    setVehiclesSource(res.source);
  };

  const refreshMembers = async () => {
    const res = await fetchTeamMembers({ force: true });
    setMembers(res.members);
    setMembersSource(res.source);
  };

  const refreshSponsors = async () => {
    const res = await fetchSponsors({ force: true });
    setSponsors(res.sponsors);
    setSponsorsSource(res.source);
  };

  const refreshInbox = async () => {
    const messagesRes = await fetchContactMessages();
    setContactMessages(messagesRes.messages);
    setMessagesReady(messagesRes.ready);
  };

  const unreadMessagesCount = contactMessages.filter((m) => !m.isRead).length;

  const handleStartEditGallery = (post: GalleryPost) => {
    setEditingGalleryId(post.id);
    setEditGalleryTitle(post.title);
    setEditGalleryCategory(post.category);
    setEditGalleryCaption(post.caption);
    setConfirmDeleteId(null);
  };

  const handleSaveGalleryEdit = async (id: string) => {
    if (!editGalleryTitle.trim()) {
      showToast("error", "Judul dokumentasi wajib diisi.");
      return;
    }

    setSavingGalleryEdit(true);
    const res = await updateGalleryPost(id, {
      title: editGalleryTitle,
      category: editGalleryCategory,
      caption: editGalleryCaption,
    });
    setSavingGalleryEdit(false);

    if (!res.ok) {
      showToast("error", res.error ?? "Gagal memperbarui metadata galeri.");
      return;
    }

    setEditingGalleryId(null);
    const refreshed = await fetchGalleryPosts({ force: true });
    setGalleryPosts(refreshed.posts);
    setGallerySource(refreshed.source);
    showToast("success", "Metadata galeri berhasil diperbarui.");
  };

  if (authStatus !== "authenticated") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030C16] font-mono text-xs uppercase tracking-[0.22em] text-[#5ED3D5]">
        MEMVERIFIKASI SESI ADMIN...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030C16] text-[#EAF4F8]">
      {/* Header */}
      <header className="border-b border-[#5ED3D5]/15 bg-[#061829]/80 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 sm:py-0 lg:px-8">
          <div className="flex items-center gap-3">
            <SagaraLogo variant="white" className="h-7 w-auto" />
            <span className="font-display text-sm font-bold tracking-[0.16em]">
              SAGARA MISSION CONTROL
            </span>
            <span className="hidden border-l border-[#5ED3D5]/20 pl-3 font-mono text-[11px] text-[#5ED3D5] sm:inline-block">
              {userEmail}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF5A1F] transition-colors hover:bg-[#FF5A1F] hover:text-[#030C16]"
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
            className={`mb-6 flex items-center gap-2.5 rounded-2xl border p-4 font-mono text-xs ${
              toast.type === "success"
                ? "border-[#5ED3D5]/40 bg-[#5ED3D5]/10 text-[#5ED3D5]"
                : "border-red-400/40 bg-red-500/10 text-red-200"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="mb-8 inline-flex flex-wrap gap-2 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829] p-1.5 sm:rounded-full">
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "hero"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <LayoutTemplate className="h-4 w-4" />
            <span>Hero Content</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("vehicles")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "vehicles"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <Cpu className="h-4 w-4" />
            <span>Armada ROV ({vehicles.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("team")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "team"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Anggota Tim ({members.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "gallery"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <ImagePlus className="h-4 w-4" />
            <span>Gallery ({galleryPosts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sponsors")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "sponsors"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <Award className="h-4 w-4" />
            <span>Sponsors ({sponsors.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inbox")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              activeTab === "inbox"
                ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "text-[#9BC2D6] hover:text-[#EAF4F8]"
            }`}
          >
            <Inbox className="h-4 w-4" />
            <span>
              Inbox ({unreadMessagesCount > 0 ? `${unreadMessagesCount} baru` : contactMessages.length})
            </span>
          </button>
        </div>

        {activeTab === "sponsors" && (
          <SponsorsAdminTab
            sponsors={sponsors}
            source={sponsorsSource}
            onRefresh={refreshSponsors}
            onToast={showToast}
          />
        )}

        {activeTab === "inbox" && (
          <InboxAdminTab
            messages={contactMessages}
            messagesReady={messagesReady}
            onRefresh={refreshInbox}
            onToast={showToast}
          />
        )}

        {activeTab === "vehicles" && (
          <VehiclesAdminTab
            vehicles={vehicles}
            source={vehiclesSource}
            onRefresh={refreshVehicles}
            onToast={showToast}
          />
        )}

        {activeTab === "team" && (
          <TeamAdminTab
            members={members}
            source={membersSource}
            onRefresh={refreshMembers}
            onToast={showToast}
          />
        )}

        {/* Hero Editor Tab */}
        {activeTab === "hero" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleHeroSubmit}
              className="space-y-4 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/80 p-6 lg:col-span-7"
            >
              <div className="border-b border-[#5ED3D5]/15 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
                TABLE: site_content · MODE: {heroSchemaMeta.schemaMode}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Badge / Eyebrow
                </label>
                <input
                  type="text"
                  required
                  value={heroForm.badge}
                  onChange={(e) =>
                    setHeroForm((prev) => ({ ...prev, badge: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Hero Title
                </label>
                <input
                  type="text"
                  required
                  value={heroForm.title}
                  onChange={(e) =>
                    setHeroForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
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
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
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
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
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
                    className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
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
                    className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingHero}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02] disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>{savingHero ? "SAVING..." : "SAVE HERO CONTENT"}</span>
              </button>
            </form>

            {/* Live Hero Preview */}
            <div className="rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/50 p-6 lg:col-span-5">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
                LIVE HERO PREVIEW
              </div>
              <div className="rounded-2xl border border-[#5ED3D5]/15 bg-[#030C16] p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#5ED3D5]">
                  {heroForm.badge}
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#EAF4F8]">
                  {heroForm.title}
                </h2>
                <p className="mt-2 font-serif text-lg italic text-[#5ED3D5]">
                  {heroForm.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9BC2D6]">
                  {heroForm.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#FF5A1F] px-4 py-2 font-mono text-[11px] font-semibold uppercase text-[#030C16]">
                    {heroForm.ctaPrimaryLabel}
                  </span>
                  <span className="rounded-full border border-[#5ED3D5]/25 px-4 py-2 font-mono text-[11px] uppercase text-[#EAF4F8]">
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
              className="space-y-4 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/80 p-6 lg:col-span-5"
            >
              <div className="border-b border-[#5ED3D5]/15 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
                UPLOAD TO BUCKET: sagara-images
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Pilih Gambar (Max 5MB)
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3 py-2 font-mono text-xs text-[#9BC2D6] file:mr-3 file:rounded-full file:border-0 file:bg-[#FF5A1F] file:px-3.5 file:py-1.5 file:font-mono file:text-[11px] file:font-semibold file:uppercase file:text-[#030C16]"
                />
              </div>

              {previewUrl && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#5ED3D5]/20 bg-[#030C16]">
                  <Image
                    src={previewUrl}
                    alt="Preview upload"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Judul Dokumentasi
                </label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Contoh: Uji Kolam ROV MK-II"
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Kategori
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {CATEGORY_PRESETS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setUploadCategory(cat)}
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                        uploadCategory === cat
                          ? "border-[#5ED3D5] bg-[#5ED3D5]/15 text-[#5ED3D5]"
                          : "border-[#5ED3D5]/20 bg-[#030C16] text-[#9BC2D6]"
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
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                  Keterangan / Caption
                </label>
                <textarea
                  rows={3}
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  placeholder="Deskripsi singkat kegiatan..."
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                />
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.01] disabled:opacity-50"
              >
                <Upload className="h-4 w-4" />
                <span>{uploading ? "UPLOADING..." : "UPLOAD GALLERY POST"}</span>
              </button>
            </form>

            {/* Gallery List */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between rounded-2xl border border-[#5ED3D5]/20 bg-[#061829]/80 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.18em]">
                <span className="text-[#EAF4F8]">
                  GALLERY POSTS ({galleryPosts.length})
                </span>
                <span className="text-[#5ED3D5]">
                  {gallerySource === "supabase"
                    ? "LIVE DATABASE"
                    : "FALLBACK PREVIEW"}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {galleryPosts.map((post) => {
                  const isConfirming = confirmDeleteId === post.id;
                  const isDeleting = deletingId === post.id;
                  const isEditing = editingGalleryId === post.id;
                  const isFallback = gallerySource === "fallback";

                  return (
                    <div
                      key={post.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#5ED3D5]/20 bg-[#061829]/70"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full bg-[#030C16]">
                          <Image
                            src={post.imageUrl}
                            alt={post.title}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 100vw, 35vw"
                            className="object-cover"
                          />
                          <span className="absolute left-3 top-3 rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/85 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#5ED3D5]">
                            {post.category}
                          </span>
                        </div>

                        {isEditing ? (
                          <div className="space-y-2.5 p-4">
                            <input
                              type="text"
                              value={editGalleryTitle}
                              onChange={(e) =>
                                setEditGalleryTitle(e.target.value)
                              }
                              placeholder="Judul foto"
                              className="w-full rounded-lg border border-[#5ED3D5]/25 bg-[#030C16] px-3 py-1.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                            />
                            <input
                              type="text"
                              value={editGalleryCategory}
                              onChange={(e) =>
                                setEditGalleryCategory(e.target.value)
                              }
                              placeholder="Kategori"
                              className="w-full rounded-lg border border-[#5ED3D5]/25 bg-[#030C16] px-3 py-1.5 font-mono text-xs text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                            />
                            <textarea
                              rows={2}
                              value={editGalleryCaption}
                              onChange={(e) =>
                                setEditGalleryCaption(e.target.value)
                              }
                              placeholder="Caption"
                              className="w-full rounded-lg border border-[#5ED3D5]/25 bg-[#030C16] px-3 py-1.5 text-xs text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                            />
                          </div>
                        ) : (
                          <div className="p-4">
                            <h3 className="font-display text-base font-bold text-[#EAF4F8]">
                              {post.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-xs text-[#9BC2D6]">
                              {post.caption}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="border-t border-[#5ED3D5]/15 px-4 py-3">
                        {isFallback ? (
                          <span className="font-mono text-[10px] uppercase text-[#6CA1B4]">
                            Sample fallback item (upload foto pertama untuk
                            mengelola database)
                          </span>
                        ) : isEditing ? (
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingGalleryId(null)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#5ED3D5]/25 px-3 py-1 font-mono text-[10px] uppercase text-[#9BC2D6]"
                            >
                              <X className="h-3 w-3" />
                              <span>Batal</span>
                            </button>
                            <button
                              type="button"
                              disabled={savingGalleryEdit}
                              onClick={() => handleSaveGalleryEdit(post.id)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#5ED3D5] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#030C16] disabled:opacity-50"
                            >
                              <Save className="h-3 w-3" />
                              <span>
                                {savingGalleryEdit ? "Menyimpan..." : "Simpan"}
                              </span>
                            </button>
                          </div>
                        ) : isConfirming ? (
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase text-red-300">
                              Hapus permanen?
                            </span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-full border border-[#5ED3D5]/25 px-3 py-1 font-mono text-[10px] uppercase text-[#9BC2D6]"
                              >
                                Batal
                              </button>
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => handleDeletePost(post)}
                                className="rounded-full bg-red-500 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-white disabled:opacity-50"
                              >
                                {isDeleting ? "Menghapus..." : "Ya, Hapus"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => handleStartEditGallery(post)}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5ED3D5] transition-colors hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(post.id)}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-red-300 transition-colors hover:text-red-200"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Hapus Foto</span>
                            </button>
                          </div>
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
