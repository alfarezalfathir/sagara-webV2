"use client";

import { useEffect, useState } from "react";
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
import { DepthMeter } from "./DepthMeter";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./ui/CustomCursor";
import { OceanScrollEnvironment } from "./ui/OceanScrollEnvironment";
import { SmoothScrollProvider } from "./ui/SmoothScrollProvider";
import { FleetAndCrewSection } from "./sections/FleetAndCrewSection";
import { DivePortalGallery } from "./sections/DivePortalGallery";
import { HeroSection } from "./sections/HeroSection";
import { PhilosophySection } from "./sections/PhilosophySection";
import { RovShowcaseSection } from "./sections/RovShowcaseSection";

export function HomePortfolio() {
  const [hero, setHero] = useState<HeroContent>(DEFAULT_HERO_CONTENT);
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);
  const [vehiclesSource, setVehiclesSource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [members, setMembers] = useState<TeamMember[]>(FALLBACK_TEAM_MEMBERS);
  const [membersSource, setMembersSource] = useState<"supabase" | "fallback">(
    "fallback"
  );
  const [posts, setPosts] = useState<GalleryPost[]>(FALLBACK_GALLERY_POSTS);
  const [postsSource, setPostsSource] = useState<"supabase" | "fallback">(
    "fallback"
  );

  useEffect(() => {
    let active = true;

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
      setVehiclesSource(vehiclesRes.source);
      setMembers(membersRes.members);
      setMembersSource(membersRes.source);
      setPosts(galleryRes.posts);
      setPostsSource(galleryRes.source);
    }

    void loadPublicData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen text-[#EAF4F8]">
        <OceanScrollEnvironment />
        <Preloader />
        <CustomCursor />
        <Navbar />
        <DepthMeter />

        <main className="relative z-10">
          <HeroSection hero={hero} />
          <PhilosophySection />
          <RovShowcaseSection />
          <FleetAndCrewSection
            vehicles={vehicles}
            members={members}
            vehiclesSource={vehiclesSource}
            membersSource={membersSource}
          />
          <DivePortalGallery posts={posts} source={postsSource} />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
