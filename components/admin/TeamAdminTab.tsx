"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import { Download, Pencil, Plus, Save, Trash2, Users, X } from "lucide-react";
import { FALLBACK_TEAM_MEMBERS } from "@/lib/fallback-data";
import {
  createTeamMember,
  deleteTeamMember,
  updateTeamMember,
} from "@/lib/supabase/data";
import type { TeamMember, TeamMemberInput } from "@/lib/types";

interface TeamAdminTabProps {
  members: TeamMember[];
  source: "supabase" | "fallback";
  onRefresh: () => Promise<void>;
  onToast: (type: "success" | "error", text: string) => void;
}

const DIVISION_PRESETS = [
  "Mechanical & Hull",
  "Electrical & Control",
  "Software & Vision",
  "Management & Operations",
] as const;

const EMPTY_MEMBER_FORM: TeamMemberInput = {
  name: "",
  role: "",
  division: "Mechanical & Hull",
  batch: "2024",
  major: "Teknik Mesin",
  avatarUrl: "",
};

export function TeamAdminTab({
  members,
  source,
  onRefresh,
  onToast,
}: TeamAdminTabProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<TeamMemberInput>(EMPTY_MEMBER_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterDivision, setFilterDivision] = useState<string>("All");
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const divisions = useMemo(() => {
    const unique = Array.from(
      new Set(members.map((m) => m.division).filter(Boolean))
    );
    return ["All", ...unique];
  }, [members]);

  const filteredMembers = useMemo(() => {
    if (filterDivision === "All") return members;
    return members.filter((m) => m.division === filterDivision);
  }, [members, filterDivision]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_MEMBER_FORM);
  };

  const handleStartEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      division: member.division,
      batch: member.batch,
      major: member.major,
      avatarUrl: member.avatarUrl ?? "",
    });
    setConfirmDeleteId(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim()) {
      onToast("error", "Nama dan jabatan anggota wajib diisi.");
      return;
    }

    setSaving(true);
    if (editingId) {
      const res = await updateTeamMember(editingId, form);
      setSaving(false);
      if (!res.ok) {
        onToast("error", res.error ?? "Gagal memperbarui anggota tim.");
        return;
      }
      resetForm();
      await onRefresh();
      onToast("success", "Data anggota tim berhasil diperbarui.");
      return;
    }

    const res = await createTeamMember(form);
    setSaving(false);
    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menambahkan anggota tim.");
      return;
    }

    resetForm();
    await onRefresh();
    onToast("success", "Anggota tim baru berhasil ditambahkan ke Supabase.");
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const res = await deleteTeamMember(id);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menghapus anggota tim.");
      return;
    }

    if (editingId === id) {
      resetForm();
    }
    await onRefresh();
    onToast("success", "Anggota tim berhasil dihapus dari database.");
  };

  const handleImportSamples = async () => {
    setImporting(true);
    for (const sample of FALLBACK_TEAM_MEMBERS) {
      const res = await createTeamMember({
        name: sample.name,
        role: sample.role,
        division: sample.division,
        batch: sample.batch,
        major: sample.major,
        avatarUrl: sample.avatarUrl,
      });
      if (!res.ok) {
        setImporting(false);
        onToast("error", res.error ?? "Gagal mengimpor data sample tim.");
        return;
      }
    }
    setImporting(false);
    await onRefresh();
    onToast(
      "success",
      `${FALLBACK_TEAM_MEMBERS.length} anggota tim sample berhasil diimpor ke Supabase.`
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Create / Edit Member Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/80 p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-[#5ED3D5]/15 pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
            {editingId
              ? "EDIT ANGGOTA · team_members"
              : "TAMBAH ANGGOTA · team_members"}
          </span>
          {editingId && (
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
            Nama Lengkap
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
            placeholder="Contoh: Raka Pratama"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Peran / Jabatan
          </label>
          <input
            type="text"
            required
            value={form.role}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, role: e.target.value }))
            }
            placeholder="Contoh: Hull & Buoyancy Architect"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Divisi
          </label>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {DIVISION_PRESETS.map((div) => (
              <button
                key={div}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, division: div }))}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                  form.division === div
                    ? "border-[#5ED3D5] bg-[#5ED3D5]/15 text-[#5ED3D5]"
                    : "border-[#5ED3D5]/20 bg-[#030C16] text-[#9BC2D6]"
                }`}
              >
                {div}
              </button>
            ))}
          </div>
          <input
            type="text"
            required
            value={form.division}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, division: e.target.value }))
            }
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Program Studi
            </label>
            <input
              type="text"
              value={form.major}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, major: e.target.value }))
              }
              placeholder="Teknik Mesin"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Angkatan
            </label>
            <input
              type="text"
              value={form.batch}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, batch: e.target.value }))
              }
              placeholder="2023"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 font-mono text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.01] disabled:opacity-50"
        >
          {editingId ? (
            <Save className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span>
            {saving
              ? "MENYIMPAN..."
              : editingId
                ? "SIMPAN PERUBAHAN ANGGOTA"
                : "TAMBAH ANGGOTA TIM"}
          </span>
        </button>
      </form>

      {/* Members Directory List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#5ED3D5]/20 bg-[#061829]/80 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.18em]">
          <div className="flex items-center gap-2 text-[#EAF4F8]">
            <Users className="h-4 w-4 text-[#5ED3D5]" />
            <span>ANGGOTA TIM ({members.length})</span>
          </div>
          <div className="flex items-center gap-3">
            {source === "fallback" && (
              <button
                type="button"
                disabled={importing}
                onClick={handleImportSamples}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#5ED3D5]/40 bg-[#5ED3D5]/15 px-3 py-1 text-[10px] font-semibold text-[#5ED3D5] transition-colors hover:bg-[#5ED3D5] hover:text-[#030C16] disabled:opacity-50"
              >
                <Download className="h-3 w-3" />
                <span>{importing ? "MENGIMPOR..." : "IMPORT SAMPLE TIM"}</span>
              </button>
            )}
            <span className="text-[#5ED3D5]">
              {source === "supabase" ? "LIVE DATABASE" : "FALLBACK PREVIEW"}
            </span>
          </div>
        </div>

        {/* Division Filter Bar */}
        <div className="flex flex-wrap gap-1.5">
          {divisions.map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setFilterDivision(div)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                filterDivision === div
                  ? "border-[#5ED3D5] bg-[#5ED3D5]/15 text-[#5ED3D5]"
                  : "border-[#5ED3D5]/20 bg-[#061829]/60 text-[#9BC2D6] hover:text-white"
              }`}
            >
              {div}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {filteredMembers.map((member) => {
            const isFallback = source === "fallback";
            const isConfirming = confirmDeleteId === member.id;
            const isDeleting = deletingId === member.id;
            const isBeingEdited = editingId === member.id;

            return (
              <div
                key={member.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                  isBeingEdited
                    ? "border-[#FF5A1F] bg-[#061829]"
                    : "border-[#5ED3D5]/20 bg-[#061829]/70"
                }`}
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                    {member.division}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#EAF4F8]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#9BC2D6]">{member.role}</p>
                  <div className="mt-2 font-mono text-[10px] text-[#7CAFDF]">
                    {member.major} · {member.batch}
                  </div>
                </div>

                <div className="mt-4 border-t border-[#5ED3D5]/15 pt-3">
                  {isFallback ? (
                    <span className="font-mono text-[10px] uppercase text-[#6CA1B4]">
                      Sample fallback — import atau tambah anggota baru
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
                          className="rounded-full border border-[#5ED3D5]/25 px-3 py-1 font-mono text-[10px] uppercase text-[#9BC2D6]"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDelete(member.id)}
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
                        onClick={() => handleStartEdit(member)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5ED3D5] transition-colors hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(member.id)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-red-300 transition-colors hover:text-red-200"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hapus</span>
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
  );
}

