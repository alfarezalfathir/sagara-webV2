"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DEFAULT_HERO_CONTENT,
  FALLBACK_GALLERY_POSTS,
  FALLBACK_TEAM_MEMBERS,
  FALLBACK_VEHICLES,
} from "@/lib/fallback-data";
import {
  fetchGalleryPosts,
  fetchHeroContent,
  fetchTeamMembers,
  fetchVehicles,
} from "@/lib/supabase/data";
import type { GalleryPost, HeroContent, TeamMember, Vehicle } from "@/lib/types";
import { DivePortalGallery } from "./sections/DivePortalGallery";
import { HeroSection } from "./sections/HeroSection";
import { HomeClosingChapters } from "./sections/HomeClosingChapters";
import { HomeEditorialSummary } from "./sections/HomeEditorialSummary";

gsap.registerPlugin(ScrollTrigger);

export function HomePortfolio() {
  const [hero, setHero] = useState<HeroContent>(DEFAULT_HERO_CONTENT);
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);
  const [members, setMembers] = useState<TeamMember[]>(FALLBACK_TEAM_MEMBERS);
  const [posts, setPosts] = useState<GalleryPost[]>(FALLBACK_GALLERY_POSTS);

  useEffect(() => {
    let active = true;
    let rafId = 0;

    async function loadPublicData() {
      const [heroRes, vehiclesRes, membersRes, galleryRes] = await Promise.all([
        fetchHeroContent(),
        fetchVehicles(),
        fetchTeamMembers(),
        fetchGalleryPosts(),
      ]);

      if (!active) return;

      setHero(heroRes.hero);
      setVehicles(vehiclesRes.vehicles);
      setMembers(membersRes.members);
      setPosts(galleryRes.posts);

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

      {/* 05-06. Squad Strip & Seafoam Partner Band */}
      <HomeClosingChapters
        members={members}
        vehicleCount={vehicles.length}
        postCount={posts.length}
      />
    </>
  );
}
