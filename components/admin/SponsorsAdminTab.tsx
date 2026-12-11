"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  Download,
  ExternalLink,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { FALLBACK_SPONSORS } from "@/lib/fallback-data";
import {
  createSponsor,
  deleteSponsor,
  updateSponsor,
} from "@/lib/supabase/data";
import type { Sponsor } from "@/lib/types";

interface SponsorsAdminTabProps {
  sponsors: Sponsor[];
  source: "supabase" | "fallback";
  onRefresh: () => Promise<void>;
  onToast: (type: "success" | "error", text: string) => void;
}

const TIER_PRESETS = [
  "Main Partner",
  "Technology Partner",
  "Supporting Partner",
  "Media Partner",
  "Institutional",
] as const;

export function SponsorsAdminTab({
  sponsors,
  source,
  onRefresh,
  onToast,
}: SponsorsAdminTabProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null);
  const [name, setName] = useState("");
  const [tier, setTier] = useState<string>("Main Partner");
  const [role, setRole] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [displayOrder, setDisplayOrder] = useState("1");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [removeLogo, setRemoveLogo] = useState(false);

  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const resetForm = () => {
    setEditingSponsor(null);
    setName("");
    setTier("Main Partner");
    setRole("");
    setWebsiteUrl("");
    setDisplayOrder(String(sponsors.length + 1));
    setLogoFile(null);
    setRemoveLogo(false);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartEdit = (sponsor: Sponsor) => {
    setEditingSponsor(sponsor);
    setName(sponsor.name);
    setTier(sponsor.tier);
    setRole(sponsor.role);
    setWebsiteUrl(sponsor.websiteUrl ?? "");
    setDisplayOrder(String(sponsor.displayOrder));
    setLogoFile(null);
    setRemoveLogo(false);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setConfirmDeleteId(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (!file) {
      setLogoFile(null);
      setPreviewUrl(null);
      return;
    }
    setLogoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setRemoveLogo(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      onToast("error", "Nama sponsor / mitra wajib diisi.");
      return;
    }

    const parsedOrder = Number(displayOrder);
    const safeOrder = Number.isFinite(parsedOrder) ? parsedOrder : 0;

    setSaving(true);
    if (editingSponsor) {
      const res = await updateSponsor(editingSponsor.id, editingSponsor, {
        name,
        tier,
        role,
        websiteUrl,
        displayOrder: safeOrder,
        logoFile,
        removeLogo,
      });
      setSaving(false);

      if (!res.ok) {
        onToast("error", res.error ?? "Gagal memperbarui sponsor.");
        return;
      }

      resetForm();
      await onRefresh();
      onToast("success", "Data sponsor berhasil diperbarui.");
      return;
    }

    const res = await createSponsor({
      name,
      tier,
      role,
      websiteUrl,
      displayOrder: safeOrder,
      logoFile,
    });
    setSaving(false);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menambahkan sponsor.");
      return;
    }

    resetForm();
    await onRefresh();
    onToast("success", "Sponsor baru berhasil ditambahkan ke Supabase.");
  };

  const handleDelete = async (sponsor: Sponsor) => {
    setDeletingId(sponsor.id);
    const res = await deleteSponsor(sponsor);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menghapus sponsor.");
      return;
    }

    if (editingSponsor?.id === sponsor.id) {
      resetForm();
    }
    await onRefresh();
    onToast("success", "Sponsor dan logo berhasil dihapus.");
  };

  const handleImportSamples = async () => {
    setImporting(true);
    for (const sample of FALLBACK_SPONSORS) {
      const res = await createSponsor({
        name: sample.name,
        tier: sample.tier,
        role: sample.role,
        websiteUrl: sample.websiteUrl,
        displayOrder: sample.displayOrder,
      });
      if (!res.ok) {
        setImporting(false);
        onToast("error", res.error ?? "Gagal mengimpor data sample sponsor.");
        return;
      }
    }
    setImporting(false);
    await onRefresh();
    onToast(
      "success",
      `${FALLBACK_SPONSORS.length} mitra awal berhasil diimpor ke Supabase.`
    );
  };

  const activePreview =
    previewUrl ?? (!removeLogo ? editingSponsor?.logoUrl ?? null : null);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Create / Edit Sponsor Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/80 p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-[#5ED3D5]/15 pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
            {editingSponsor ? "EDIT SPONSOR · sponsors" : "TAMBAH SPONSOR · sponsors"}
          </span>
          {editingSponsor && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-full border border-[#5ED3D5]/25 px-2.5 py-1 font-mono text-[10px] uppercase text-[#9BC2D6] hover:text-white"
            >
              <X className="h-3 w-3" />
              <span>Batal Edit</span>
            </button>
          )}
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Nama Sponsor / Mitra
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: PT Dirgantara Maritim"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Tier Kemitraan
          </label>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {TIER_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTier(preset)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                  tier === preset
                    ? "border-[#5ED3D5] bg-[#5ED3D5]/15 text-[#5ED3D5]"
                    : "border-[#5ED3D5]/20 bg-[#030C16] text-[#9BC2D6]"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            placeholder="Tier custom"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2 text-xs text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Peran / Keterangan Singkat
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Contoh: Propulsion & Hardware"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Urutan
            </label>
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 font-mono text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Link Website (Opsional)
          </label>
          <input
            type="text"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://perusahaan.co.id atau /about"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Logo Sponsor (Opsional · Maks 5 MB)
          </label>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#5ED3D5]/30 bg-[#030C16]/75 p-4 text-center transition-colors hover:border-[#FF5A1F]">
            <Upload className="mb-1.5 h-5 w-5 text-[#5ED3D5]" />
            <span className="font-mono text-xs text-[#EAF4F8]">
              {logoFile ? logoFile.name : "Pilih file logo PNG / SVG / WebP"}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {activePreview && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#5ED3D5]/20 bg-[#030C16] p-3">
              <div className="relative h-10 w-28 overflow-hidden">
                <Image
                  src={activePreview}
                  alt="Preview logo"
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setLogoFile(null);
                  if (previewUrl) {
                    URL.revokeObjectURL(previewUrl);
                    setPreviewUrl(null);
                  }
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                  if (editingSponsor?.logoUrl) {
                    setRemoveLogo(true);
                  }
                }}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5A1F] hover:underline"
              >
                Hapus Logo
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.01] disabled:opacity-60"
        >
          {editingSponsor ? (
            <Save className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span>
            {saving
              ? "Menyimpan..."
              : editingSponsor
                ? "Simpan Perubahan"
                : "Tambah Sponsor"}
          </span>
        </button>
      </form>

      {/* Sponsors List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#5ED3D5]/15 bg-[#061829]/60 px-4 py-3">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#5ED3D5]">
            Sponsor &amp; Partner ({sponsors.length}) ·{" "}
            <span className="text-[#FF5A1F]">
              {source === "supabase" ? "LIVE SUPABASE" : "FALLBACK (BELUM ADA DATA DB)"}
            </span>
          </div>

          {source === "fallback" && (
            <button
              type="button"
              disabled={importing}
              onClick={handleImportSamples}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5ED3D5]/40 bg-[#5ED3D5]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5ED3D5] transition-colors hover:bg-[#5ED3D5] hover:text-[#030C16] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{importing ? "Mengimpor..." : "Import Sample ke DB"}</span>
            </button>
          )}
        </div>

        <div className="space-y-3">
          {sponsors.map((sponsor) => {
            const isFallback = source === "fallback";
            return (
              <div
                key={sponsor.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#5ED3D5]/15 bg-[#061829]/80 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#030C16] p-1.5">
                    {sponsor.logoUrl ? (
                      <Image
                        src={sponsor.logoUrl}
                        alt={sponsor.name}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    ) : (
                      <span className="font-mono text-[10px] text-[#6CA1B4]">
                        #{sponsor.displayOrder}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#5ED3D5]/35 bg-[#5ED3D5]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5ED3D5]">
                        {sponsor.tier}
                      </span>
                      <span className="font-mono text-[10px] text-[#6CA1B4]">
                        Order {sponsor.displayOrder}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate font-display text-base font-bold text-[#EAF4F8]">
                      {sponsor.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BC2D6]">
                      {sponsor.role && <span>{sponsor.role}</span>}
                      {sponsor.websiteUrl && (
                        <a
                          href={sponsor.websiteUrl}
                          target={
                            /^https?:\/\//i.test(sponsor.websiteUrl)
                              ? "_blank"
                              : undefined
                          }
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5ED3D5] hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>Link</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {!isFallback && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(sponsor)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#5ED3D5]/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5ED3D5] hover:bg-[#5ED3D5] hover:text-[#030C16]"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteId === sponsor.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={deletingId === sponsor.id}
                          onClick={() => handleDelete(sponsor)}
                          className="rounded-full bg-red-500 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase text-white"
                        >
                          {deletingId === sponsor.id ? "..." : "Yakin Hapus"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-full border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#9BC2D6]"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(sponsor.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-red-400/35 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-red-300 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

