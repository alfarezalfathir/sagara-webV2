"use client";

import { useRef, useState, type FormEvent } from "react";
import { Cpu, Download, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { FALLBACK_VEHICLES } from "@/lib/fallback-data";
import {
  createVehicle,
  deleteVehicle,
  updateVehicle,
} from "@/lib/supabase/data";
import type { Vehicle, VehicleInput } from "@/lib/types";

interface VehiclesAdminTabProps {
  vehicles: Vehicle[];
  source: "supabase" | "fallback";
  onRefresh: () => Promise<void>;
  onToast: (type: "success" | "error", text: string) => void;
}

const STATUS_PRESETS = ["ACTIVE", "STANDBY", "ARCHIVED"] as const;

const EMPTY_VEHICLE_FORM: VehicleInput = {
  code: "",
  name: "",
  year: "2026",
  depthRating: "100M",
  status: "ACTIVE",
  weight: "",
  thrusters: "6x Vectored BLDC",
  dimensions: "",
  description: "",
};

function statusBadgeClass(status: string): string {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "border-[#5ED3D5]/50 bg-[#5ED3D5]/15 text-[#5ED3D5]";
    case "STANDBY":
      return "border-[#FF5A1F]/50 bg-[#FF5A1F]/15 text-[#FF5A1F]";
    default:
      return "border-[#6CA1B4]/35 bg-[#030C16] text-[#9BC2D6]";
  }
}

export function VehiclesAdminTab({
  vehicles,
  source,
  onRefresh,
  onToast,
}: VehiclesAdminTabProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<VehicleInput>(EMPTY_VEHICLE_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_VEHICLE_FORM);
  };

  const handleStartEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setForm({
      code: vehicle.code,
      name: vehicle.name,
      year: vehicle.year,
      depthRating: vehicle.depthRating,
      status: vehicle.status,
      weight: vehicle.weight,
      thrusters: vehicle.thrusters,
      dimensions: vehicle.dimensions,
      description: vehicle.description,
    });
    setConfirmDeleteId(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      onToast("error", "Nama wahana wajib diisi.");
      return;
    }

    setSaving(true);
    if (editingId) {
      const res = await updateVehicle(editingId, form);
      setSaving(false);
      if (!res.ok) {
        onToast("error", res.error ?? "Gagal memperbarui wahana ROV.");
        return;
      }
      resetForm();
      await onRefresh();
      onToast("success", "Data wahana ROV berhasil diperbarui.");
      return;
    }

    const res = await createVehicle(form);
    setSaving(false);
    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menambahkan wahana ROV.");
      return;
    }

    resetForm();
    await onRefresh();
    onToast("success", "Wahana ROV baru berhasil ditambahkan ke Supabase.");
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const res = await deleteVehicle(id);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menghapus wahana ROV.");
      return;
    }

    if (editingId === id) {
      resetForm();
    }
    await onRefresh();
    onToast("success", "Wahana ROV berhasil dihapus dari database.");
  };

  const handleImportSamples = async () => {
    setImporting(true);
    for (const sample of FALLBACK_VEHICLES) {
      const res = await createVehicle({
        code: sample.code,
        name: sample.name,
        year: sample.year,
        depthRating: sample.depthRating,
        status: sample.status,
        weight: sample.weight,
        thrusters: sample.thrusters,
        dimensions: sample.dimensions,
        description: sample.description,
      });
      if (!res.ok) {
        setImporting(false);
        onToast("error", res.error ?? "Gagal mengimpor data sample wahana.");
        return;
      }
    }
    setImporting(false);
    await onRefresh();
    onToast(
      "success",
      `${FALLBACK_VEHICLES.length} unit armada sample berhasil diimpor ke Supabase.`
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Create / Edit Vehicle Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-[#5ED3D5]/20 bg-[#061829]/80 p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-[#5ED3D5]/15 pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
            {editingId ? "EDIT WAHANA · vehicles" : "TAMBAH WAHANA · vehicles"}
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Nama Wahana
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="SAGARA MK-II"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Kode Unit
            </label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, code: e.target.value }))
              }
              placeholder="SGR-02"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 font-mono text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Tahun / Musim
            </label>
            <input
              type="text"
              value={form.year}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, year: e.target.value }))
              }
              placeholder="2026"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 font-mono text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Rating Kedalaman
            </label>
            <input
              type="text"
              value={form.depthRating}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, depthRating: e.target.value }))
              }
              placeholder="100M"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 font-mono text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Status Operasional
          </label>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_PRESETS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, status: st }))}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                  form.status.toUpperCase() === st
                    ? "border-[#5ED3D5] bg-[#5ED3D5]/15 text-[#5ED3D5]"
                    : "border-[#5ED3D5]/20 bg-[#030C16] text-[#9BC2D6]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Bobot
            </label>
            <input
              type="text"
              value={form.weight}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, weight: e.target.value }))
              }
              placeholder="16.4 KG"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
              Propulsi / Thrusters
            </label>
            <input
              type="text"
              value={form.thrusters}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, thrusters: e.target.value }))
              }
              placeholder="6x Vectored BLDC"
              className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Dimensi
          </label>
          <input
            type="text"
            value={form.dimensions}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, dimensions: e.target.value }))
            }
            placeholder="540 x 420 x 340 mm"
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
            Deskripsi &amp; Spesifikasi
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Ringkasan kemampuan wahana, rangka, dan subsistem utama..."
            className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#030C16] px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
          />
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
                ? "SIMPAN PERUBAHAN WAHANA"
                : "TAMBAH WAHANA ROV"}
          </span>
        </button>
      </form>

      {/* Vehicles Ledger List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#5ED3D5]/20 bg-[#061829]/80 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.18em]">
          <div className="flex items-center gap-2 text-[#EAF4F8]">
            <Cpu className="h-4 w-4 text-[#5ED3D5]" />
            <span>ARMADA WAHANA ({vehicles.length})</span>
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
                <span>{importing ? "MENGIMPOR..." : "IMPORT SAMPLE ARMADA"}</span>
              </button>
            )}
            <span className="text-[#5ED3D5]">
              {source === "supabase" ? "LIVE DATABASE" : "FALLBACK PREVIEW"}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {vehicles.map((vehicle) => {
            const isFallback = source === "fallback";
            const isConfirming = confirmDeleteId === vehicle.id;
            const isDeleting = deletingId === vehicle.id;
            const isBeingEdited = editingId === vehicle.id;

            return (
              <div
                key={vehicle.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  isBeingEdited
                    ? "border-[#FF5A1F] bg-[#061829]"
                    : "border-[#5ED3D5]/20 bg-[#061829]/70"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CAFDF]">
                      <span>{vehicle.code}</span>
                      <span>·</span>
                      <span>{vehicle.year}</span>
                      <span>·</span>
                      <span className="text-[#5ED3D5]">
                        {vehicle.depthRating}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#EAF4F8]">
                      {vehicle.name}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${statusBadgeClass(
                      vehicle.status
                    )}`}
                  >
                    {vehicle.status}
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#9BC2D6] sm:text-sm">
                  {vehicle.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#5ED3D5]/15 py-2.5 font-mono text-[10px]">
                  <div>
                    <span className="block text-[#6CA1B4]">WEIGHT</span>
                    <span className="text-[#EAF4F8]">{vehicle.weight}</span>
                  </div>
                  <div>
                    <span className="block text-[#6CA1B4]">PROPULSION</span>
                    <span className="text-[#EAF4F8]">{vehicle.thrusters}</span>
                  </div>
                  <div>
                    <span className="block text-[#6CA1B4]">DIMENSIONS</span>
                    <span className="text-[#EAF4F8]">{vehicle.dimensions}</span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  {isFallback ? (
                    <span className="font-mono text-[10px] uppercase text-[#6CA1B4]">
                      Sample fallback — klik &quot;Import Sample Armada&quot; atau
                      tambah wahana baru untuk edit database
                    </span>
                  ) : isConfirming ? (
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-red-300">
                        Hapus {vehicle.name} permanen?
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
                          onClick={() => handleDelete(vehicle.id)}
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
                        onClick={() => handleStartEdit(vehicle)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5ED3D5] transition-colors hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(vehicle.id)}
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

