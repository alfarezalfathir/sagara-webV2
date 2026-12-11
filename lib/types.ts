export interface HeroContent {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
}

export interface Vehicle {
  id: string;
  code: string;
  name: string;
  year: string;
  depthRating: string;
  status: string;
  weight: string;
  thrusters: string;
  dimensions: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  batch: string;
  major: string;
  avatarUrl?: string;
}

export interface GalleryPost {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  storagePath?: string;
  createdAt?: string;
}

export type RovFocusTarget =
  | "overview"
  | "dome"
  | "thrusters"
  | "buoyancy"
  | "manipulator";

export type SiteContentSchemaMode =
  | "json_hero_row"
  | "key_value_rows"
  | "flat_columns"
  | "empty";

export interface HeroContentResult {
  hero: HeroContent;
  source: "supabase" | "fallback";
  schemaMode: SiteContentSchemaMode;
  rowId?: string;
  columnNames?: string[];
}

export interface UploadGalleryInput {
  file: File;
  title: string;
  category: string;
  caption: string;
}

export interface UpdateGalleryInput {
  title: string;
  category: string;
  caption: string;
}

export type VehicleInput = Omit<Vehicle, "id">;

export type TeamMemberInput = Omit<TeamMember, "id">;

export interface Sponsor {
  id: string;
  name: string;
  tier: string;
  role: string;
  websiteUrl?: string;
  logoUrl?: string;
  storagePath?: string;
  displayOrder: number;
  createdAt?: string;
}

export interface SponsorInput {
  name: string;
  tier: string;
  role: string;
  websiteUrl?: string;
  logoUrl?: string;
  displayOrder?: number;
  logoFile?: File | null;
  removeLogo?: boolean;
}

export interface ContactMessage {
  id: string;
  topic: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt?: string;
}

export interface ContactMessageInput {
  topic: string;
  name: string;
  email: string;
  message: string;
}

