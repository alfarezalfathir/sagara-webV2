"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { fetchSponsors, getCachedSponsors } from "@/lib/supabase/data";
import type { Sponsor } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const IMPACT_BAR_COLORS = ["bg-[#5ED3D5]", "bg-[#329290]", "bg-[#FF5A1F]"];

export default function SponsorPage() {
  const { t } = useLanguage();
  const tiersWrapRef = useRef<HTMLDivElement>(null);
  const ghostCurrentRef = useRef<HTMLDivElement>(null);
  const [sponsors, setSponsors] = useState<Sponsor[]>(() => getCachedSponsors());

  useEffect(() => {
    let active = true;
    void fetchSponsors().then((res) => {
      if (!active) return;
      setSponsors(res.sponsors);
    });
    return () => {
      active = false;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const wrap = tiersWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const impactBars = wrap.querySelectorAll(".impact-fill-bar");
      if (impactBars.length > 0) {
        gsap.fromTo(
          impactBars,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: wrap,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const tiers = wrap.querySelectorAll(".depth-tier-row");
      if (tiers.length > 0) {
        gsap.fromTo(
          tiers,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: tiers[0],
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (ghostCurrentRef.current) {
        gsap.fromTo(
          ghostCurrentRef.current,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ghostCurrentRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, tiersWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <PageOpeningStage
        eyebrow={t.sponsor.opening.eyebrow}
        titleLead={t.sponsor.opening.titleLead}
        titleItalic={t.sponsor.opening.titleItalic}
        description={t.sponsor.opening.description}
        metaLeft={{
          label: t.sponsor.opening.metaLeftLabel,
          value: t.sponsor.opening.metaLeftValue,
        }}
        metaCenter={{
          label: t.sponsor.opening.metaCenterLabel,
          value: t.sponsor.opening.metaCenterValue,
        }}
        scrollAnchor={{
          label: t.sponsor.opening.scrollLabel,
          action: t.sponsor.opening.scrollAction,
          href: "#sponsor-tiers",
        }}
      />

      <div
        id="sponsor-tiers"
        ref={tiersWrapRef}
        className="overflow-hidden bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Impact Strip with Sequential Water-Fill Bars */}
          <div className="grid divide-y divide-white/15 border-b border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {t.sponsor.impacts.map((impact, idx) => (
              <div
                key={impact.label}
                className={
                  idx === 0
                    ? "pb-6 sm:pr-6"
                    : idx === 1
                      ? "py-6 sm:px-6 sm:pt-0"
                      : "pt-6 sm:pl-6 sm:pt-0 sm:pb-6"
                }
              >
                <div
                  className={`impact-fill-bar mb-4 h-[2px] w-full ${IMPACT_BAR_COLORS[idx]}`}
                />
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                  {impact.label}
                </div>
                <div className="mt-2 font-display text-3xl font-bold text-[#EAF4F8]">
                  {impact.value}
                </div>
                <p className="mt-1 text-xs text-[#9BC2D6]">{impact.desc}</p>
              </div>
            ))}
          </div>

          {/* Ocean Depth-Strata Partnership Tiers */}
          <div className="mt-16 divide-y divide-white/15 border-y border-white/15">
            {t.sponsor.tiers.map((item) => (
              <div
                key={item.code}
                className="depth-tier-row grid gap-6 py-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-[#FF5A1F]">{item.code}</span>
                    <span className="text-[#5ED3D5]">{item.tag}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                    {item.tier}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#7CAFDF] sm:text-sm">
                    {item.focus}
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#CFE6F1]/85 lg:col-span-7">
                  {item.benefits.map((benefit, bIdx) => (
                    <li
                      key={benefit}
                      className="flex items-baseline gap-3.5 border-b border-white/8 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-[10px] text-[#5ED3D5]">
                        0{bIdx + 1}
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Partner Wall with Scroll-Scrubbed Ghost Current */}
          <div className="relative mt-20">
            <div
              aria-hidden="true"
              className="pointer-events-none mb-2 flex select-none justify-center overflow-hidden opacity-[0.06]"
            >
              <div
                ref={ghostCurrentRef}
                className="whitespace-nowrap font-display text-[clamp(3rem,10vw,7.5rem)] font-extrabold uppercase leading-none tracking-tighter text-transparent"
                style={{
                  WebkitTextStroke: "1.5px rgba(94, 211, 213, 0.9)",
                  willChange: "transform",
                }}
              >
                PARTNERSHIP · SAGARA ITENAS · 2026
              </div>
            </div>

            <div className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
              {t.sponsor.partnerWallLabel}
            </div>
            <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {sponsors.map((sponsor) => {
                const href = sponsor.websiteUrl?.trim();
                const isExternal = href ? /^https?:\/\//i.test(href) : false;

                const tileInner = (
                  <div className="flex h-full flex-col items-center justify-between gap-2 text-center">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                      {sponsor.tier}
                    </span>

                    {sponsor.logoUrl ? (
                      <div className="relative h-12 w-full max-w-[160px]">
                        <Image
                          src={sponsor.logoUrl}
                          alt={sponsor.name}
                          fill
                          unoptimized
                          sizes="160px"
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <span className="font-display text-base font-bold tracking-wide text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                        {sponsor.name}
                      </span>
                    )}

                    <span className="flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-[#9BC2D6]">
                      <span className="truncate max-w-[180px]">
                        {sponsor.logoUrl ? sponsor.name : sponsor.role || t.sponsor.visitWebsite}
                      </span>
                      {href && (
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-[#5ED3D5]" />
                      )}
                    </span>
                  </div>
                );

                const tileClass =
                  "group flex min-h-32 flex-col justify-center bg-[#041423] p-5 transition-colors hover:bg-[#084E81]/35";

                if (href && isExternal) {
                  return (
                    <a
                      key={sponsor.id}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VISIT"
                      className={tileClass}
                    >
                      {tileInner}
                    </a>
                  );
                }

                if (href && href.startsWith("/")) {
                  return (
                    <Link
                      key={sponsor.id}
                      href={href}
                      data-cursor="OPEN"
                      className={tileClass}
                    >
                      {tileInner}
                    </Link>
                  );
                }

                return (
                  <div key={sponsor.id} className={tileClass}>
                    {tileInner}
                  </div>
                );
              })}

              <Link
                href="/contact?topic=Sponsorship"
                data-cursor="PARTNER"
                className="group flex min-h-32 flex-col items-center justify-center gap-2 bg-[#041423] p-5 text-center transition-colors hover:bg-[#084E81]/35"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF5A1F]">
                  {t.sponsor.openSlotLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#CFE6F1]/80 group-hover:text-[#EAF4F8]">
                  <span>{t.sponsor.openSlotCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Single Focused Sponsorship CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                {t.sponsor.ctaEyebrow}
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                {t.sponsor.ctaTitle}
              </h3>
            </div>
            <Link
              href="/contact?topic=Sponsorship"
              data-cursor="PARTNER"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02]"
            >
              <span>{t.sponsor.ctaBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
