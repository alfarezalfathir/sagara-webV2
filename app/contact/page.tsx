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
import { useLanguage } from "@/lib/i18n/useLanguage";
import { submitContactMessage } from "@/lib/supabase/data";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function ContactContent() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const sonarInnerRef = useRef<HTMLDivElement>(null);
  const sonarOuterRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const urlTopic = searchParams.get("topic") ?? t.contact.topics[0].value;

  const [topicOverride, setTopicOverride] = useState<{
    param: string;
    value: string;
  } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToDb, setSavedToDb] = useState(false);
  const [submitNote, setSubmitNote] = useState("");

  const topic =
    topicOverride?.param === urlTopic ? topicOverride.value : urlTopic;

  const activeTopicLabel =
    t.contact.topics.find(
      (opt) => opt.value.toLowerCase() === topic.toLowerCase()
    )?.label ?? topic;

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setSubmitNote("");
    const res = await submitContactMessage({
      topic: activeTopicLabel,
      name,
      email,
      message,
    });
    setSubmitting(false);

    setSavedToDb(res.ok);
    if (!res.ok) {
      setSubmitNote(res.error ?? t.contact.fallbackNote);
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:sagara.rov@itenas.ac.id?subject=${encodeURIComponent(
    `[Sagara Web] ${activeTopicLabel} — ${name || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${activeTopicLabel}\n\n${message}`
  )}`;

  return (
    <div>
      <PageOpeningStage
        eyebrow={t.contact.opening.eyebrow}
        titleLead={t.contact.opening.titleLead}
        titleItalic={t.contact.opening.titleItalic}
        description={t.contact.opening.description}
        metaLeft={{
          label: t.contact.opening.metaLeftLabel,
          value: t.contact.opening.metaLeftValue,
        }}
        metaCenter={{
          label: t.contact.opening.metaCenterLabel,
          value: t.contact.opening.metaCenterValue,
        }}
        scrollAnchor={{
          label: t.contact.opening.scrollLabel,
          action: t.contact.opening.scrollAction,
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
                    {t.contact.labLabel}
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
                    {t.contact.emailLabel}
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
                    {t.contact.socialLabel}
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
                      {savedToDb ? t.contact.savedEyebrow : t.contact.readyEyebrow}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                      {t.contact.thankYouPrefix} {name}.
                    </h2>
                    <p className="text-sm leading-relaxed text-[#CFE6F1]/85">
                      {savedToDb
                        ? t.contact.savedBodyStart
                        : t.contact.readyBodyStart}{" "}
                      <span className="font-semibold text-[#5ED3D5]">
                        {activeTopicLabel}
                      </span>{" "}
                      {savedToDb
                        ? t.contact.savedBodyEnd
                        : t.contact.readyBodyEnd}
                    </p>
                    {!savedToDb && submitNote && (
                      <p className="rounded-lg border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3.5 py-2.5 font-mono text-[11px] text-[#FF5A1F]">
                        {t.contact.fallbackNote}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] ${
                          savedToDb
                            ? "border border-[#5ED3D5]/35 bg-[#030C16]/80 text-[#5ED3D5] hover:border-[#5ED3D5]"
                            : "bg-[#FF5A1F] text-[#030C16]"
                        }`}
                      >
                        <Mail className="h-4 w-4" />
                        <span>
                          {savedToDb
                            ? t.contact.openEmailOptionalBtn
                            : t.contact.sendEmailBtn}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setSavedToDb(false);
                          setSubmitNote("");
                          setName("");
                          setEmail("");
                          setMessage("");
                        }}
                        className="rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] hover:border-[#5ED3D5]"
                      >
                        {t.contact.newMsgBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-white/12 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#5ED3D5]">
                      {t.contact.formHeader}
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                        {t.contact.topicLabel}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {t.contact.topics.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setTopicOverride({
                                param: urlTopic,
                                value: opt.value,
                              })
                            }
                            className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                              topic.toLowerCase() === opt.value.toLowerCase()
                                ? "border-[#5ED3D5] bg-[#5ED3D5]/18 text-[#5ED3D5]"
                                : "border-white/15 bg-[#030C16]/70 text-[#9BC2D6]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                          {t.contact.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.contact.namePlaceholder}
                          className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                          {t.contact.emailInputLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t.contact.emailPlaceholder}
                          className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]">
                        {t.contact.messageLabel}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contact.messagePlaceholder}
                        className="w-full rounded-lg border border-white/15 bg-[#030C16]/85 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none focus:border-[#5ED3D5]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02] disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
                      </span>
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

function ContactFallback() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-28 font-mono text-xs uppercase tracking-[0.2em] text-[#5ED3D5]">
      {t.contact.loading}
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactFallback />}>
      <ContactContent />
    </Suspense>
  );
}
