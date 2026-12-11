"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  fetchGalleryPosts,
  fetchHeroContent,
  fetchSponsors,
  fetchTeamMembers,
  fetchVehicles,
  getCachedGalleryPosts,
  getCachedHeroContent,
  getCachedSponsors,
  getCachedTeamMembers,
  getCachedVehicles,
} from "@/lib/supabase/data";
import type {
  GalleryPost,
  HeroContent,
  Sponsor,
  TeamMember,
  Vehicle,
} from "@/lib/types";
import { DivePortalGallery } from "./DivePortalGallery";
import { HeroSection } from "./HeroSection";
import { HomeClosingChapters } from "./HomeClosingChapters";
import { HomeEditorialSummary } from "./HomeEditorialSummary";

gsap.registerPlugin(ScrollTrigger);

export function HomePortfolio() {
  const [hero, setHero] = useState<HeroContent>(() => getCachedHeroContent());
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => getCachedVehicles());
  const [members, setMembers] = useState<TeamMember[]>(() =>
    getCachedTeamMembers()
  );
  const [posts, setPosts] = useState<GalleryPost[]>(() =>
    getCachedGalleryPosts()
  );
  const [sponsors, setSponsors] = useState<Sponsor[]>(() =>
    getCachedSponsors()
  );

  useEffect(() => {
    let active = true;
    let rafId = 0;

    async function loadPublicData() {
      const [heroRes, vehiclesRes, membersRes, galleryRes, sponsorsRes] =
        await Promise.all([
          fetchHeroContent(),
          fetchVehicles(),
          fetchTeamMembers(),
          fetchGalleryPosts(),
          fetchSponsors(),
        ]);

      if (!active) return;

      setHero(heroRes.hero);
      setVehicles(vehiclesRes.vehicles);
      setMembers(membersRes.members);
      setPosts(galleryRes.posts);
      setSponsors(sponsorsRes.sponsors);

      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    void loadPublicData();

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* 01. Surface Opening */}
      <HeroSection hero={hero} />

      {/* 02-03. Welcome Current Statement & Full-Bleed Cinema Research Showcase */}
      <HomeEditorialSummary vehicles={vehicles} />

      {/* 04. Flagship Pinned D I V E Portal & Horizontal Gallery */}
      <DivePortalGallery posts={posts} />

      {/* 05-06. Squad Strip & Deep-Ocean Partnership Ledger */}
      <HomeClosingChapters
        members={members}
        vehicleCount={vehicles.length}
        postCount={posts.length}
        sponsors={sponsors}
      />
    </>
  );
}

