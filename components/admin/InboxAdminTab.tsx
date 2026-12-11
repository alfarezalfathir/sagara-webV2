"use client";

import { useState } from "react";
import { Mail, MailOpen, RefreshCw, Trash2 } from "lucide-react";
import {
  deleteContactMessage,
  markContactMessageRead,
} from "@/lib/supabase/data";
import type { ContactMessage } from "@/lib/types";

interface InboxAdminTabProps {
  messages: ContactMessage[];
  messagesReady: boolean;
  onRefresh: () => Promise<void>;
  onToast: (type: "success" | "error", text: string) => void;
}

function formatDateTime(iso?: string): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function InboxAdminTab({
  messages,
  messagesReady,
  onRefresh,
  onToast,
}: InboxAdminTabProps) {
  const [filterMode, setFilterMode] = useState<"all" | "unread">("all");
  const [busyMsgId, setBusyMsgId] = useState<string | null>(null);
  const [confirmMsgDeleteId, setConfirmMsgDeleteId] = useState<string | null>(
    null
  );

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const visibleMessages =
    filterMode === "unread" ? messages.filter((m) => !m.isRead) : messages;

  const handleToggleRead = async (msg: ContactMessage) => {
    setBusyMsgId(msg.id);
    const res = await markContactMessageRead(msg.id, !msg.isRead);
    setBusyMsgId(null);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal mengubah status pesan.");
      return;
    }
    await onRefresh();
  };

  const handleDeleteMessage = async (id: string) => {
    setBusyMsgId(id);
    const res = await deleteContactMessage(id);
    setBusyMsgId(null);
    setConfirmMsgDeleteId(null);

    if (!res.ok) {
      onToast("error", res.error ?? "Gagal menghapus pesan.");
      return;
    }
    await onRefresh();
    onToast("success", "Pesan kontak berhasil dihapus.");
  };

  return (
    <div className="space-y-6">
      {!messagesReady && (
        <div className="rounded-2xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 p-4 font-mono text-xs text-[#EAF4F8]">
          Tabel <span className="text-[#FF5A1F]">contact_messages</span> belum
          siap atau RLS belum aktif. Jalankan file{" "}
          <span className="text-[#5ED3D5]">
            supabase/migrations/002_sponsors_inbox.sql
          </span>{" "}
          di SQL Editor Supabase lalu klik Refresh.
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#5ED3D5]/15 bg-[#061829]/70 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#5ED3D5]">
              Pesan Masuk ({messages.length})
            </span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#FF5A1F] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#030C16]">
                {unreadCount} Baru
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-[#5ED3D5]/20 bg-[#030C16] p-0.5 font-mono text-[10px] uppercase">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  filterMode === "all"
                    ? "bg-[#5ED3D5] font-semibold text-[#030C16]"
                    : "text-[#9BC2D6]"
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("unread")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  filterMode === "unread"
                    ? "bg-[#5ED3D5] font-semibold text-[#030C16]"
                    : "text-[#9BC2D6]"
                }`}
              >
                Belum Dibaca ({unreadCount})
              </button>
            </div>

            <button
              type="button"
              onClick={() => void onRefresh()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5ED3D5]/25 px-3 py-1.5 font-mono text-[10px] uppercase text-[#EAF4F8] hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {visibleMessages.length === 0 ? (
          <div className="rounded-3xl border border-[#5ED3D5]/15 bg-[#061829]/60 p-10 text-center font-mono text-xs uppercase tracking-[0.16em] text-[#9BC2D6]">
            {filterMode === "unread"
              ? "Tidak ada pesan yang belum dibaca."
              : "Belum ada pesan masuk dari halaman Contact."}
          </div>
        ) : (
          <div className="space-y-3">
            {visibleMessages.map((msg) => {
              const replyHref = `mailto:${encodeURIComponent(
                msg.email
              )}?subject=${encodeURIComponent(
                `Re: [${msg.topic}] — Tim ROV Sagara Itenas`
              )}`;

              return (
                <div
                  key={msg.id}
                  className={`rounded-2xl border p-5 transition-colors ${
                    msg.isRead
                      ? "border-[#5ED3D5]/15 bg-[#061829]/65"
                      : "border-[#5ED3D5]/45 bg-[#072036]/90"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {!msg.isRead && (
                          <span
                            className="h-2 w-2 rounded-full bg-[#FF5A1F]"
                            title="Belum dibaca"
                          />
                        )}
                        <span className="rounded-full border border-[#5ED3D5]/30 bg-[#5ED3D5]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5ED3D5]">
                          {msg.topic}
                        </span>
                        <span className="font-mono text-[10px] text-[#7CAFDF]">
                          {formatDateTime(msg.createdAt)}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#EAF4F8]">
                        {msg.name}
                      </h3>
                      <a
                        href={replyHref}
                        className="inline-block font-mono text-xs text-[#5ED3D5] hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={busyMsgId === msg.id}
                        onClick={() => handleToggleRead(msg)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#5ED3D5]/25 px-3 py-1.5 font-mono text-[10px] uppercase text-[#EAF4F8] hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
                      >
                        {msg.isRead ? (
                          <>
                            <Mail className="h-3 w-3" />
                            <span>Tandai Baru</span>
                          </>
                        ) : (
                          <>
                            <MailOpen className="h-3 w-3" />
                            <span>Tandai Dibaca</span>
                          </>
                        )}
                      </button>

                      <a
                        href={replyHref}
                        className="inline-flex items-center gap-1 rounded-full bg-[#5ED3D5] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase text-[#030C16]"
                      >
                        <span>Balas Email</span>
                      </a>

                      {confirmMsgDeleteId === msg.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyMsgId === msg.id}
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="rounded-full bg-red-500 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase text-white"
                          >
                            Yakin Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmMsgDeleteId(null)}
                            className="rounded-full border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#9BC2D6]"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmMsgDeleteId(msg.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-red-400/35 px-3 py-1.5 font-mono text-[10px] uppercase text-red-300 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 whitespace-pre-line border-t border-white/10 pt-3 text-sm leading-relaxed text-[#CFE6F1]">
                    {msg.message}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
