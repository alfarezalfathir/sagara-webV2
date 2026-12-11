"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const TOPIC_OPTIONS = [
  "Riset & Kolaborasi",
  "Sponsorship",
  "Media & Publikasi",
  "Join Team",
] as const;

function ContactContent() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sonarInnerRef = useRef<HTMLDivElement>(null);
  const sonarOuterRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const urlTopic = searchParams.get("topic") ?? "Riset & Kolaborasi";

  const [topicOverride, setTopicOverride] = useState<{
    param: string;
    value: string;
  } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const topic =
    topicOverride?.param === urlTopic ? topicOverride.value : urlTopic;

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (sonarInnerRef.current) {
        gsap.fromTo(
          sonarInnerRef.current,
          { scale: 0.72, opacity: 0.3 },
          {
            scale: 1.18,
            opacity: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );
      }

      if (sonarOuterRef.current) {
        gsap.fromTo(
          sonarOuterRef.current,
          { scale: 0.62, opacity: 0.22 },
          {
            scale: 1.32,
            opacity: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );
      }

      const lines = section.querySelectorAll(".sonar-line");
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.1,
            duration: 0.7,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (formWrapRef.current) {
        gsap.fromTo(
          formWrapRef.current,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formWrapRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:sagara.rov@itenas.ac.id?subject=${encodeURIComponent(
    `[Sagara Web] ${topic} — ${name || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Nama: ${name}\nEmail: ${email}\nTopik: ${topic}\n\n${message}`
  )}`;

  return (
    <div>
      <PageOpeningStage
        eyebrow="Contact — Itenas Bandung"
        titleLead="Hubungi"
        titleItalic="Tim Sagara"
        description="Terbuka untuk diskusi riset robotika bawah air, kemitraan industri, liputan media, dan kolaborasi bersama Institut Teknologi Nasional Bandung."
        metaLeft={{
          label: "Kampus",
          value: "Jl. PH.H. Mustofa No.23, Bandung",
        }}
        metaCenter={{
          label: "Koordinat Lab",
          value: "6.8975° S, 107.6358° E",
        }}
        scrollAnchor={{
          label: "Kanal Komunikasi",
          action: "Gulir untuk Mengirim Pesan",
          href: "#contact-channels",
        }}
      />

      <div
        id="contact-channels"
        ref={sectionRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Sonar Channels */}
            <div className="relative space-y-6 lg:col-span-5">
              {/* Scroll-Driven Concentric Sonar Ripple Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 top-12 flex items-center justify-center"
              >
                <div
                  ref={sonarInnerRef}
                  className="h-64 w-64 rounded-full border border-[#5ED3D5]"
                  style={{ willChange: "transform, opacity" }}
                />
                <div
                  ref={sonarOuterRef}
                  className="absolute h-96 w-96 rounded-full border border-[#7CAFDF]"
                  style={{ willChange: "transform, opacity" }}
                />
              </div>

              <div className="relative z-10">
                <div className="sonar-line h-px w-full bg-[#5ED3D5]/20" />
                <div className="py-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                    Laboratorium &amp; Kampus
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#EAF4F8]">
                    Institut Teknologi Nasional (ITENAS) Bandung
                    <br />
                    Jl. PH.H. Mustofa No.23, Bandung 40124, Jawa Barat
                  </p>
                  <div className="mt-2 font-mono text-[11px] text-[#7CAFDF]">
                    6.8975° S, 107.6358° E
                  </div>
                </div>
                <div className="sonar-line h-px w-full bg-[#5ED3D5]/20" />

                <div className="py-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                    Email Resmi Tim
                  </div>
                  <a
                    href="mailto:sagara.rov@itenas.ac.id"
                    className="mt-2 block font-mono text-sm text-[#EAF4F8] hover:text-[#5ED3D5]"
                  >
                    sagara.rov@itenas.ac.id
                  </a>
                </div>
                <div className="sonar-line h-px w-full bg-[#5ED3D5]/20" />

                <div className="py-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                    Kanal Sosial
                  </div>
                  <div className="mt-2 space-y-1 font-mono text-xs text-[#9BC2D6]">
                    <div>Instagram: @sagara_itenas</div>
                    <div>LinkedIn: Sagara ROV Team Itenas</div>
                  </div>
                </div>
                <div className="sonar-line h-px w-full bg-[#5ED3D5]/20" />
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div
              ref={formWrapRef}
              className="lg:col-span-7"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="rounded-xl border border-white/15 bg-[#041423]/80 p-6 backdrop-blur-md sm:p-9">
                {submitted ? (
                  <div className="space-y-5 py-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                      Pesan Siap Dikirim
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                      Terima kasih, {name}.
                    </h2>
                    <p className="text-sm leading-relaxed text-[#CFE6F1]/85">
                      Ringkasan pesan untuk topik{" "}
                      <span className="font-semibold text-[#5ED3D5]">
                        {topic}
                      </span>{" "}
                      telah disiapkan. Klik tombol di bawah untuk langsung
                      mengirimkannya melalui aplikasi email Anda.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16]"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Kirim via Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setEmail("");
                          setMessage("");
                        }}
                        className="rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] hover:border-[#5ED3D5]"
                      >
                        Buat Pesan Baru
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-white/12 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
                      Kirim Pesan Langsung
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                        Topik Pembahasan
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {TOPIC_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setTopicOverride({ param: urlTopic, value: opt })
                            }
                            className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                              topic.toLowerCase() === opt.toLowerCase()
                                ? "border-[#5ED3D5] bg-[#5ED3D5]/18 text-[#5ED3D5]"
                                : "border-white/15 bg-[#030C16]/70 text-[#9BC2D6]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                          Nama / Institusi
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Nama lengkap atau perusahaan"
                          className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                          Alamat Email
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama@institusi.co.id"
                          className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                        Pesan
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tuliskan rencana kolaborasi, riset, atau sponsorship..."
                        className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Siapkan Pesan</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center pt-28 font-mono text-xs uppercase tracking-[0.2em] text-[#5ED3D5]">
          Memuat halaman kontak...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
