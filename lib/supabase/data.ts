import {
  DEFAULT_HERO_CONTENT,
  FALLBACK_GALLERY_POSTS,
  FALLBACK_SPONSORS,
  FALLBACK_TEAM_MEMBERS,
  FALLBACK_VEHICLES,
} from "@/lib/fallback-data";
import type {
  ContactMessage,
  ContactMessageInput,
  GalleryPost,
  HeroContent,
  HeroContentResult,
  SiteContentSchemaMode,
  Sponsor,
  SponsorInput,
  TeamMember,
  TeamMemberInput,
  UpdateGalleryInput,
  UploadGalleryInput,
  Vehicle,
  VehicleInput,
} from "@/lib/types";
import { getSupabaseClient } from "./client";

const BUCKET_NAME = "sagara-images";
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const SUPABASE_CACHE_TTL_MS = 30_000;
const FALLBACK_CACHE_TTL_MS = 5_000;

export type PublicCacheScope =
  | "hero"
  | "vehicles"
  | "members"
  | "gallery"
  | "sponsors";

export interface FetchOptions {
  force?: boolean;
}

interface CacheEntry<T> {
  data: T;
  fetchedAt: number;
  ttl: number;
}

const publicCache = new Map<PublicCacheScope, CacheEntry<unknown>>();
const publicInFlight = new Map<PublicCacheScope, Promise<unknown>>();

export function invalidatePublicCache(scope?: PublicCacheScope): void {
  if (scope) {
    publicCache.delete(scope);
    publicInFlight.delete(scope);
    return;
  }
  publicCache.clear();
  publicInFlight.clear();
}

async function withPublicCache<T extends { source: "supabase" | "fallback" }>(
  scope: PublicCacheScope,
  options: FetchOptions | undefined,
  loader: () => Promise<T>
): Promise<T> {
  if (typeof window === "undefined") {
    return loader();
  }

  if (!options?.force) {
    const cached = publicCache.get(scope) as CacheEntry<T> | undefined;
    if (cached && Date.now() - cached.fetchedAt < cached.ttl) {
      return cached.data;
    }

    const existingPromise = publicInFlight.get(scope) as Promise<T> | undefined;
    if (existingPromise) {
      return existingPromise;
    }
  }

  const requestPromise = loader()
    .then((result) => {
      publicCache.set(scope, {
        data: result,
        fetchedAt: Date.now(),
        ttl:
          result.source === "supabase"
            ? SUPABASE_CACHE_TTL_MS
            : FALLBACK_CACHE_TTL_MS,
      });
      return result;
    })
    .finally(() => {
      if (publicInFlight.get(scope) === requestPromise) {
        publicInFlight.delete(scope);
      }
    });

  publicInFlight.set(scope, requestPromise);
  return requestPromise;
}

export function getCachedHeroContent(): HeroContent {
  if (typeof window === "undefined") return DEFAULT_HERO_CONTENT;
  const cached = publicCache.get("hero") as CacheEntry<HeroContentResult> | undefined;
  return cached?.data.hero ?? DEFAULT_HERO_CONTENT;
}

export function getCachedVehicles(): Vehicle[] {
  if (typeof window === "undefined") return FALLBACK_VEHICLES;
  const cached = publicCache.get("vehicles") as
    | CacheEntry<{ vehicles: Vehicle[]; source: "supabase" | "fallback" }>
    | undefined;
  return cached?.data.vehicles ?? FALLBACK_VEHICLES;
}

export function getCachedTeamMembers(): TeamMember[] {
  if (typeof window === "undefined") return FALLBACK_TEAM_MEMBERS;
  const cached = publicCache.get("members") as
    | CacheEntry<{ members: TeamMember[]; source: "supabase" | "fallback" }>
    | undefined;
  return cached?.data.members ?? FALLBACK_TEAM_MEMBERS;
}

export function getCachedGalleryPosts(): GalleryPost[] {
  if (typeof window === "undefined") return FALLBACK_GALLERY_POSTS;
  const cached = publicCache.get("gallery") as
    | CacheEntry<{ posts: GalleryPost[]; source: "supabase" | "fallback" }>
    | undefined;
  return cached?.data.posts ?? FALLBACK_GALLERY_POSTS;
}

export function getCachedSponsors(): Sponsor[] {
  if (typeof window === "undefined") return FALLBACK_SPONSORS;
  const cached = publicCache.get("sponsors") as
    | CacheEntry<{ sponsors: Sponsor[]; source: "supabase" | "fallback" }>
    | undefined;
  return cached?.data.sponsors ?? FALLBACK_SPONSORS;
}

type RawRecord = Record<string, unknown>;

function isRecord(value: unknown): value is RawRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  row: RawRecord,
  keys: string[],
  fallback = ""
): string {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
    if (typeof val === "number") {
      return String(val);
    }
  }
  return fallback;
}

function parseJsonObject(val: unknown): RawRecord | null {
  if (isRecord(val)) return val;
  if (typeof val === "string") {
    try {
      const parsed: unknown = JSON.parse(val);
      return isRecord(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return null;
}

function extractHeroFromObject(obj: RawRecord): HeroContent {
  return {
    badge: readString(
      obj,
      ["badge", "hero_badge", "eyebrow", "tagline"],
      DEFAULT_HERO_CONTENT.badge
    ),
    title: readString(
      obj,
      ["title", "hero_title", "heading", "headline"],
      DEFAULT_HERO_CONTENT.title
    ),
    subtitle: readString(
      obj,
      ["subtitle", "hero_subtitle", "subheading", "subheadline"],
      DEFAULT_HERO_CONTENT.subtitle
    ),
    description: readString(
      obj,
      ["description", "hero_description", "summary", "body"],
      DEFAULT_HERO_CONTENT.description
    ),
    ctaPrimaryLabel: readString(
      obj,
      ["ctaPrimaryLabel", "cta_primary_label", "cta_primary", "primary_cta"],
      DEFAULT_HERO_CONTENT.ctaPrimaryLabel
    ),
    ctaSecondaryLabel: readString(
      obj,
      [
        "ctaSecondaryLabel",
        "cta_secondary_label",
        "cta_secondary",
        "secondary_cta",
      ],
      DEFAULT_HERO_CONTENT.ctaSecondaryLabel
    ),
  };
}

function parseSiteContentRows(rows: RawRecord[]): HeroContentResult {
  if (rows.length === 0) {
    return {
      hero: DEFAULT_HERO_CONTENT,
      source: "fallback",
      schemaMode: "empty",
    };
  }

  // Case A: A row with key/name/section === 'hero' holding a JSON payload
  const heroJsonRow = rows.find((row) => {
    const key = readString(row, ["key", "section", "name", "slug"]).toLowerCase();
    return key === "hero" || key === "hero_content";
  });

  if (heroJsonRow) {
    const jsonPayload =
      parseJsonObject(heroJsonRow.value) ??
      parseJsonObject(heroJsonRow.content) ??
      parseJsonObject(heroJsonRow.data);

    if (jsonPayload) {
      return {
        hero: extractHeroFromObject(jsonPayload),
        source: "supabase",
        schemaMode: "json_hero_row",
        rowId: readString(heroJsonRow, ["id"]) || undefined,
        columnNames: Object.keys(heroJsonRow),
      };
    }
  }

  // Case B: Multiple key-value rows like hero_title, hero_subtitle, hero_description
  const kvMap: RawRecord = {};
  let hasKvHeroKeys = false;
  for (const row of rows) {
    const key = readString(row, ["key", "name", "slug"]);
    if (key.startsWith("hero_") || key.startsWith("cta_")) {
      const val = row.value ?? row.content ?? row.text ?? row.data;
      if (typeof val === "string") {
        kvMap[key] = val;
        hasKvHeroKeys = true;
      }
    }
  }

  if (hasKvHeroKeys) {
    return {
      hero: extractHeroFromObject(kvMap),
      source: "supabase",
      schemaMode: "key_value_rows",
      columnNames: Object.keys(rows[0]),
    };
  }

  // Case C: Single flat row with columns such as hero_title/title, hero_subtitle/subtitle, etc.
  const firstRow = rows[0];
  return {
    hero: extractHeroFromObject(firstRow),
    source: "supabase",
    schemaMode: "flat_columns",
    rowId: readString(firstRow, ["id"]) || undefined,
    columnNames: Object.keys(firstRow),
  };
}

export async function fetchHeroContent(
  options?: FetchOptions
): Promise<HeroContentResult> {
  return withPublicCache("hero", options, async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return {
        hero: DEFAULT_HERO_CONTENT,
        source: "fallback",
        schemaMode: "empty",
      };
    }

    try {
      const { data, error } = await supabase.from("site_content").select("*");
      if (error || !data || data.length === 0) {
        return {
          hero: DEFAULT_HERO_CONTENT,
          source: "fallback",
          schemaMode: "empty",
        };
      }

      const validRows = data.filter(isRecord);
      return parseSiteContentRows(validRows);
    } catch {
      return {
        hero: DEFAULT_HERO_CONTENT,
        source: "fallback",
        schemaMode: "empty",
      };
    }
  });
}

async function persistHeroContent(
  hero: HeroContent,
  meta?: {
    schemaMode?: SiteContentSchemaMode;
    rowId?: string;
    columnNames?: string[];
  }
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi pada environment." };
  }

  try {
    // Re-inspect current rows so we never guess missing columns
    const { data: existingRows, error: fetchError } = await supabase
      .from("site_content")
      .select("*");

    if (fetchError) {
      return { ok: false, error: fetchError.message };
    }

    const rows = (existingRows ?? []).filter(isRecord);
    const detected = parseSiteContentRows(rows);
    const mode = meta?.schemaMode && meta.schemaMode !== "empty" ? meta.schemaMode : detected.schemaMode;

    if (mode === "json_hero_row" && rows.length > 0) {
      const targetRow =
        rows.find((r) => {
          const k = readString(r, ["key", "section", "name", "slug"]).toLowerCase();
          return k === "hero" || k === "hero_content";
        }) ?? rows[0];

      const payloadCol =
        "value" in targetRow
          ? "value"
          : "content" in targetRow
            ? "content"
            : "data" in targetRow
              ? "data"
              : "value";

      const updatePayload: RawRecord = {
        [payloadCol]: {
          badge: hero.badge,
          title: hero.title,
          subtitle: hero.subtitle,
          description: hero.description,
          ctaPrimaryLabel: hero.ctaPrimaryLabel,
          ctaSecondaryLabel: hero.ctaSecondaryLabel,
        },
      };

      const rowId = readString(targetRow, ["id"]);
      const query = rowId
        ? supabase.from("site_content").update(updatePayload).eq("id", rowId)
        : supabase
            .from("site_content")
            .update(updatePayload)
            .eq("key", readString(targetRow, ["key"], "hero"));

      const { error } = await query;
      return error ? { ok: false, error: error.message } : { ok: true };
    }

    if (mode === "key_value_rows" && rows.length > 0) {
      const cols = Object.keys(rows[0]);
      const keyCol = cols.includes("key")
        ? "key"
        : cols.includes("name")
          ? "name"
          : "slug";
      const valCol = cols.includes("value")
        ? "value"
        : cols.includes("content")
          ? "content"
          : "text";

      const pairs: Array<[string, string]> = [
        ["hero_badge", hero.badge],
        ["hero_title", hero.title],
        ["hero_subtitle", hero.subtitle],
        ["hero_description", hero.description],
        ["cta_primary_label", hero.ctaPrimaryLabel],
        ["cta_secondary_label", hero.ctaSecondaryLabel],
      ];

      for (const [k, v] of pairs) {
        const existing = rows.find((r) => readString(r, [keyCol]) === k);
        if (existing) {
          const id = readString(existing, ["id"]);
          const { error } = id
            ? await supabase.from("site_content").update({ [valCol]: v }).eq("id", id)
            : await supabase.from("site_content").update({ [valCol]: v }).eq(keyCol, k);
          if (error) return { ok: false, error: error.message };
        }
      }
      return { ok: true };
    }

    if (mode === "flat_columns" && rows.length > 0) {
      const targetRow = rows[0];
      const cols = new Set(Object.keys(targetRow));
      const updatePayload: RawRecord = {};

      const assignIfColExists = (candidates: string[], val: string) => {
        const match = candidates.find((c) => cols.has(c));
        if (match) updatePayload[match] = val;
      };

      assignIfColExists(["hero_badge", "badge", "eyebrow", "tagline"], hero.badge);
      assignIfColExists(["hero_title", "title", "heading", "headline"], hero.title);
      assignIfColExists(
        ["hero_subtitle", "subtitle", "subheading", "subheadline"],
        hero.subtitle
      );
      assignIfColExists(
        ["hero_description", "description", "summary", "body"],
        hero.description
      );
      assignIfColExists(
        ["cta_primary_label", "ctaPrimaryLabel", "cta_primary"],
        hero.ctaPrimaryLabel
      );
      assignIfColExists(
        ["cta_secondary_label", "ctaSecondaryLabel", "cta_secondary"],
        hero.ctaSecondaryLabel
      );

      if (Object.keys(updatePayload).length === 0) {
        return {
          ok: false,
          error:
            "Kolom Hero tidak ditemukan pada tabel site_content yang ada.",
        };
      }

      const rowId = readString(targetRow, ["id"]);
      if (!rowId) {
        return { ok: false, error: "Row site_content tidak memiliki kolom id." };
      }

      const { error } = await supabase
        .from("site_content")
        .update(updatePayload)
        .eq("id", rowId);

      return error ? { ok: false, error: error.message } : { ok: true };
    }

    // Empty table: insert canonical json hero row first, fallback to flat row if needed
    const { error: insertJsonError } = await supabase.from("site_content").insert({
      key: "hero",
      value: {
        badge: hero.badge,
        title: hero.title,
        subtitle: hero.subtitle,
        description: hero.description,
        ctaPrimaryLabel: hero.ctaPrimaryLabel,
        ctaSecondaryLabel: hero.ctaSecondaryLabel,
      },
    });

    if (!insertJsonError) {
      return { ok: true };
    }

    const { error: insertFlatError } = await supabase.from("site_content").insert({
      hero_badge: hero.badge,
      hero_title: hero.title,
      hero_subtitle: hero.subtitle,
      hero_description: hero.description,
      cta_primary_label: hero.ctaPrimaryLabel,
      cta_secondary_label: hero.ctaSecondaryLabel,
    });

    return insertFlatError
      ? { ok: false, error: insertFlatError.message }
      : { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan konten Hero.",
    };
  }
}

export async function updateHeroContent(
  hero: HeroContent,
  meta?: {
    schemaMode?: SiteContentSchemaMode;
    rowId?: string;
    columnNames?: string[];
  }
): Promise<{ ok: boolean; error?: string }> {
  const result = await persistHeroContent(hero, meta);
  if (result.ok) {
    invalidatePublicCache("hero");
  }
  return result;
}

type SupabaseInstance = NonNullable<ReturnType<typeof getSupabaseClient>>;

function formatSupabaseWriteError(message: string, table: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("row-level security") || lower.includes("permission denied")) {
    return `${message} — Aktifkan RLS policy WRITE untuk role authenticated pada tabel "${table}" di Supabase SQL Editor.`;
  }
  return message;
}

interface AdaptiveField {
  candidates: string[];
  value: unknown;
}

function extractMissingColumn(message: string): string | null {
  const postgrestMatch = /Could not find the '([^']+)' column/.exec(message);
  if (postgrestMatch?.[1]) return postgrestMatch[1];
  const pgMatch = /column "([^"]+)" of relation/.exec(message);
  if (pgMatch?.[1]) return pgMatch[1];
  return null;
}

function extractNotNullColumn(message: string): string | null {
  const match = /null value in column "([^"]+)" of relation/.exec(message);
  return match?.[1] ?? null;
}

async function getTableColumns(
  supabase: SupabaseInstance,
  table: string
): Promise<Set<string> | null> {
  const { data, error } = await supabase.from(table).select("*").limit(1);
  if (error || !data || data.length === 0 || !isRecord(data[0])) {
    return null;
  }
  return new Set(Object.keys(data[0]));
}

function buildAdaptiveRecord(
  existingCols: Set<string> | null,
  fields: AdaptiveField[]
): RawRecord {
  const record: RawRecord = {};
  for (const field of fields) {
    if (field.value === undefined) continue;
    if (existingCols) {
      const matchedCol = field.candidates.find((c) => existingCols.has(c));
      if (matchedCol) {
        record[matchedCol] = field.value;
      }
    } else if (field.candidates[0]) {
      record[field.candidates[0]] = field.value;
    }
  }
  return record;
}

async function runMutationWithColumnRetry<T>(
  initialPayload: RawRecord,
  executor: (
    payload: RawRecord
  ) => PromiseLike<{ data: T | null; error: { message: string } | null }>,
  fields?: AdaptiveField[]
): Promise<{ data: T | null; error: { message: string } | null }> {
  const currentPayload: RawRecord = { ...initialPayload };
  const triedMissingCols = new Set<string>();
  const filledNotNullCols = new Set<string>();

  for (let attempt = 0; attempt < 16; attempt += 1) {
    const result = await executor(currentPayload);
    if (!result.error) return result;

    const missingCol = extractMissingColumn(result.error.message);
    if (missingCol && missingCol in currentPayload) {
      triedMissingCols.add(missingCol);
      delete currentPayload[missingCol];

      if (fields) {
        const matchedField = fields.find((f) =>
          f.candidates.includes(missingCol)
        );
        const nextCandidate = matchedField?.candidates.find(
          (c) => !triedMissingCols.has(c) && !(c in currentPayload)
        );
        if (nextCandidate && matchedField) {
          currentPayload[nextCandidate] = matchedField.value;
        }
      }

      if (Object.keys(currentPayload).length === 0) {
        return result;
      }
      continue;
    }

    const notNullCol = extractNotNullColumn(result.error.message);
    if (notNullCol && !filledNotNullCols.has(notNullCol) && fields) {
      const matchedField = fields.find((f) =>
        f.candidates.includes(notNullCol)
      );
      if (matchedField && matchedField.value !== undefined) {
        filledNotNullCols.add(notNullCol);
        currentPayload[notNullCol] = matchedField.value;
        continue;
      }
    }

    return result;
  }

  return executor(currentPayload);
}

function mapVehicleRow(row: RawRecord, idx: number): Vehicle {
  return {
    id: readString(row, ["id"], `veh-${idx + 1}`),
    code: readString(row, ["code", "serial", "tag"], `ROV-0${idx + 1}`),
    name: readString(row, ["name", "title", "model"], `SAGARA UNIT ${idx + 1}`),
    year: readString(row, ["year", "season", "generation"], "2025"),
    depthRating: readString(row, ["depth_rating", "max_depth", "depth"], "100M"),
    status: readString(row, ["status", "state"], "ACTIVE").toUpperCase(),
    weight: readString(row, ["weight", "mass"], "16.0 KG"),
    thrusters: readString(row, ["thrusters", "propulsion"], "6x Vectored BLDC"),
    dimensions: readString(row, ["dimensions", "size"], "520 x 400 x 320 mm"),
    description: readString(
      row,
      ["description", "summary", "specs", "notes"],
      "Wahana robotika bawah air Sagara Itenas Bandung."
    ),
  };
}

function mapTeamMemberRow(row: RawRecord, idx: number): TeamMember {
  return {
    id: readString(row, ["id"], `tm-${idx + 1}`),
    name: readString(row, ["name", "full_name"], `Member ${idx + 1}`),
    role: readString(row, ["role", "position", "title"], "ROV Engineer"),
    division: readString(row, ["division", "department", "squad"], "Engineering"),
    batch: readString(row, ["batch", "generation", "year"], "2023"),
    major: readString(row, ["major", "program", "study_program"], "Itenas Bandung"),
    avatarUrl: readString(row, ["avatar_url", "image_url", "photo_url"]) || undefined,
  };
}

export async function fetchVehicles(options?: FetchOptions): Promise<{
  vehicles: Vehicle[];
  source: "supabase" | "fallback";
}> {
  return withPublicCache("vehicles", options, async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { vehicles: FALLBACK_VEHICLES, source: "fallback" };
    }

    try {
      const { data, error } = await supabase.from("vehicles").select("*");
      if (error || !data || data.length === 0) {
        return { vehicles: FALLBACK_VEHICLES, source: "fallback" };
      }

      const mapped = data.filter(isRecord).map(mapVehicleRow);
      return { vehicles: mapped, source: "supabase" };
    } catch {
      return { vehicles: FALLBACK_VEHICLES, source: "fallback" };
    }
  });
}

export async function fetchTeamMembers(options?: FetchOptions): Promise<{
  members: TeamMember[];
  source: "supabase" | "fallback";
}> {
  return withPublicCache("members", options, async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { members: FALLBACK_TEAM_MEMBERS, source: "fallback" };
    }

    try {
      const { data, error } = await supabase.from("team_members").select("*");
      if (error || !data || data.length === 0) {
        return { members: FALLBACK_TEAM_MEMBERS, source: "fallback" };
      }

      const mapped = data.filter(isRecord).map(mapTeamMemberRow);
      return { members: mapped, source: "supabase" };
    } catch {
      return { members: FALLBACK_TEAM_MEMBERS, source: "fallback" };
    }
  });
}

export async function fetchGalleryPosts(options?: FetchOptions): Promise<{
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}> {
  return withPublicCache("gallery", options, async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { posts: FALLBACK_GALLERY_POSTS, source: "fallback" };
    }

    try {
      const { data, error } = await supabase
        .from("gallery_posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return { posts: FALLBACK_GALLERY_POSTS, source: "fallback" };
      }

      const mapped = data
        .filter(isRecord)
        .map((row, idx): GalleryPost => ({
          id: readString(row, ["id"], `gal-${idx + 1}`),
          title: readString(row, ["title", "name", "heading"], "Dokumentasi Sagara"),
          category: readString(row, ["category", "tag", "type"], "Pool Test"),
          caption: readString(
            row,
            ["caption", "description", "summary", "notes"],
            "Dokumentasi kegiatan riset dan pengujian Tim ROV Sagara Itenas."
          ),
          imageUrl: readString(
            row,
            ["image_url", "url", "photo_url", "src"],
            "/images/gallery-pooltest.svg"
          ),
          storagePath: readString(row, ["storage_path", "path"]) || undefined,
          createdAt: readString(row, ["created_at"]) || undefined,
        }));

      return { posts: mapped, source: "supabase" };
    } catch {
      return { posts: FALLBACK_GALLERY_POSTS, source: "fallback" };
    }
  });
}

export function extractStoragePath(imageUrl: string, bucket = BUCKET_NAME): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = imageUrl.indexOf(marker);
  if (idx !== -1) {
    return decodeURIComponent(imageUrl.slice(idx + marker.length));
  }
  const signedMarker = `/storage/v1/object/sign/${bucket}/`;
  const signedIdx = imageUrl.indexOf(signedMarker);
  if (signedIdx !== -1) {
    const raw = imageUrl.slice(signedIdx + signedMarker.length).split("?")[0];
    return decodeURIComponent(raw);
  }
  return null;
}

export async function uploadGalleryPost(
  input: UploadGalleryInput
): Promise<{ ok: boolean; post?: GalleryPost; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { file, title, category, caption } = input;

  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "File harus berupa gambar (PNG, JPG, WebP, SVG)." };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Ukuran file maksimal 5 MB." };
  }

  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();
  const storagePath = `gallery/${Date.now()}-${sanitizedName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return { ok: false, error: `Gagal upload ke storage: ${uploadError.message}` };
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(storagePath);

  const publicUrl = urlData.publicUrl;

  // Attempt insert using standard columns first (`caption`, `storage_path`), fallback cleanly
  const primaryPayload = {
    title: title.trim(),
    category: category.trim() || "Pool Test",
    caption: caption.trim(),
    image_url: publicUrl,
    storage_path: storagePath,
  };

  let { data: inserted, error: insertError } = await supabase
    .from("gallery_posts")
    .insert(primaryPayload)
    .select("*")
    .single();

  if (insertError) {
    // Retry with minimal columns in case `storage_path` or `caption` isn't in existing schema
    const fallbackPayload = {
      title: title.trim(),
      category: category.trim() || "Pool Test",
      image_url: publicUrl,
    };
    const retry = await supabase
      .from("gallery_posts")
      .insert(fallbackPayload)
      .select("*")
      .single();

    inserted = retry.data;
    insertError = retry.error;
  }

  if (insertError || !isRecord(inserted)) {
    // Cleanup orphan file in bucket
    await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
    return {
      ok: false,
      error: insertError?.message ?? "Gagal menyimpan metadata galeri ke database.",
    };
  }

  invalidatePublicCache("gallery");

  return {
    ok: true,
    post: {
      id: readString(inserted, ["id"]),
      title: readString(inserted, ["title"], title),
      category: readString(inserted, ["category"], category),
      caption: readString(inserted, ["caption", "description"], caption),
      imageUrl: readString(inserted, ["image_url"], publicUrl),
      storagePath: readString(inserted, ["storage_path"], storagePath),
      createdAt: readString(inserted, ["created_at"]) || undefined,
    },
  };
}

export async function deleteGalleryPost(
  post: GalleryPost
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error: deleteError } = await supabase
    .from("gallery_posts")
    .delete()
    .eq("id", post.id);

  if (deleteError) {
    return { ok: false, error: deleteError.message };
  }

  const path = post.storagePath ?? extractStoragePath(post.imageUrl, BUCKET_NAME);
  if (path) {
    await supabase.storage.from(BUCKET_NAME).remove([path]);
  }

  invalidatePublicCache("gallery");
  return { ok: true };
}

export async function updateGalleryPost(
  id: string,
  input: UpdateGalleryInput
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    const existingCols = await getTableColumns(supabase, "gallery_posts");
    const fields: AdaptiveField[] = [
      { candidates: ["title", "name", "heading"], value: input.title.trim() },
      {
        candidates: ["category", "tag", "type"],
        value: input.category.trim() || "Pool Test",
      },
      {
        candidates: ["caption", "description", "summary", "notes"],
        value: input.caption.trim(),
      },
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { error } = await runMutationWithColumnRetry(
      payload,
      (clean) =>
        supabase.from("gallery_posts").update(clean).eq("id", id).select("id"),
      fields
    );

    if (error) {
      return {
        ok: false,
        error: formatSupabaseWriteError(error.message, "gallery_posts"),
      };
    }

    invalidatePublicCache("gallery");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui data galeri.",
    };
  }
}

export async function createVehicle(
  input: VehicleInput
): Promise<{ ok: boolean; vehicle?: Vehicle; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    const existingCols = await getTableColumns(supabase, "vehicles");
    const fields: AdaptiveField[] = [
      { candidates: ["code", "serial", "tag"], value: input.code.trim() },
      { candidates: ["name", "title", "model"], value: input.name.trim() },
      { candidates: ["year", "season", "generation"], value: input.year.trim() },
      {
        candidates: ["depth_rating", "max_depth", "depth"],
        value: input.depthRating.trim(),
      },
      {
        candidates: ["status", "state"],
        value: input.status.trim().toUpperCase() || "ACTIVE",
      },
      { candidates: ["weight", "mass"], value: input.weight.trim() },
      {
        candidates: ["thrusters", "propulsion"],
        value: input.thrusters.trim(),
      },
      {
        candidates: ["dimensions", "size"],
        value: input.dimensions.trim(),
      },
      {
        candidates: ["description", "summary", "specs", "notes"],
        value: input.description.trim(),
      },
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { data, error } = await runMutationWithColumnRetry(
      payload,
      (clean) => supabase.from("vehicles").insert(clean).select("*").single(),
      fields
    );

    if (error || !isRecord(data)) {
      return {
        ok: false,
        error: formatSupabaseWriteError(
          error?.message ?? "Gagal menambahkan wahana ROV.",
          "vehicles"
        ),
      };
    }

    invalidatePublicCache("vehicles");
    return { ok: true, vehicle: mapVehicleRow(data, 0) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menambahkan wahana ROV.",
    };
  }
}

export async function updateVehicle(
  id: string,
  input: VehicleInput
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    const existingCols = await getTableColumns(supabase, "vehicles");
    const fields: AdaptiveField[] = [
      { candidates: ["code", "serial", "tag"], value: input.code.trim() },
      { candidates: ["name", "title", "model"], value: input.name.trim() },
      { candidates: ["year", "season", "generation"], value: input.year.trim() },
      {
        candidates: ["depth_rating", "max_depth", "depth"],
        value: input.depthRating.trim(),
      },
      {
        candidates: ["status", "state"],
        value: input.status.trim().toUpperCase() || "ACTIVE",
      },
      { candidates: ["weight", "mass"], value: input.weight.trim() },
      {
        candidates: ["thrusters", "propulsion"],
        value: input.thrusters.trim(),
      },
      {
        candidates: ["dimensions", "size"],
        value: input.dimensions.trim(),
      },
      {
        candidates: ["description", "summary", "specs", "notes"],
        value: input.description.trim(),
      },
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { error } = await runMutationWithColumnRetry(
      payload,
      (clean) =>
        supabase.from("vehicles").update(clean).eq("id", id).select("id"),
      fields
    );

    if (error) {
      return {
        ok: false,
        error: formatSupabaseWriteError(error.message, "vehicles"),
      };
    }

    invalidatePublicCache("vehicles");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui wahana ROV.",
    };
  }
}

export async function deleteVehicle(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("vehicles").delete().eq("id", id);
  if (error) {
    return { ok: false, error: formatSupabaseWriteError(error.message, "vehicles") };
  }
  invalidatePublicCache("vehicles");
  return { ok: true };
}

export async function createTeamMember(
  input: TeamMemberInput
): Promise<{ ok: boolean; member?: TeamMember; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    const existingCols = await getTableColumns(supabase, "team_members");
    const fields: AdaptiveField[] = [
      { candidates: ["name", "full_name"], value: input.name.trim() },
      { candidates: ["role", "position", "title"], value: input.role.trim() },
      {
        candidates: ["division", "department", "squad"],
        value: input.division.trim(),
      },
      {
        candidates: ["batch", "generation", "year"],
        value: input.batch.trim(),
      },
      {
        candidates: ["major", "program", "study_program"],
        value: input.major.trim(),
      },
      ...(input.avatarUrl?.trim()
        ? [
            {
              candidates: ["avatar_url", "image_url", "photo_url"],
              value: input.avatarUrl.trim(),
            },
          ]
        : []),
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { data, error } = await runMutationWithColumnRetry(
      payload,
      (clean) =>
        supabase.from("team_members").insert(clean).select("*").single(),
      fields
    );

    if (error || !isRecord(data)) {
      return {
        ok: false,
        error: formatSupabaseWriteError(
          error?.message ?? "Gagal menambahkan anggota tim.",
          "team_members"
        ),
      };
    }

    invalidatePublicCache("members");
    return { ok: true, member: mapTeamMemberRow(data, 0) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menambahkan anggota tim.",
    };
  }
}

export async function updateTeamMember(
  id: string,
  input: TeamMemberInput
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    const existingCols = await getTableColumns(supabase, "team_members");
    const fields: AdaptiveField[] = [
      { candidates: ["name", "full_name"], value: input.name.trim() },
      { candidates: ["role", "position", "title"], value: input.role.trim() },
      {
        candidates: ["division", "department", "squad"],
        value: input.division.trim(),
      },
      {
        candidates: ["batch", "generation", "year"],
        value: input.batch.trim(),
      },
      {
        candidates: ["major", "program", "study_program"],
        value: input.major.trim(),
      },
      ...(input.avatarUrl !== undefined
        ? [
            {
              candidates: ["avatar_url", "image_url", "photo_url"],
              value: input.avatarUrl.trim() || null,
            },
          ]
        : []),
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { error } = await runMutationWithColumnRetry(
      payload,
      (clean) =>
        supabase.from("team_members").update(clean).eq("id", id).select("id"),
      fields
    );

    if (error) {
      return {
        ok: false,
        error: formatSupabaseWriteError(error.message, "team_members"),
      };
    }

    invalidatePublicCache("members");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui anggota tim.",
    };
  }
}

export async function deleteTeamMember(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) {
    return {
      ok: false,
      error: formatSupabaseWriteError(error.message, "team_members"),
    };
  }
  invalidatePublicCache("members");
  return { ok: true };
}

function readNumber(row: RawRecord, keys: string[], fallback: number): number {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "number" && Number.isFinite(val)) {
      return val;
    }
    if (typeof val === "string" && val.trim().length > 0) {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return fallback;
}

function mapSponsorRow(row: RawRecord, idx: number): Sponsor {
  return {
    id: readString(row, ["id"], `spn-${idx + 1}`),
    name: readString(row, ["name", "title"], `Sponsor ${idx + 1}`),
    tier: readString(row, ["tier", "level", "category"], "Supporting Partner"),
    role: readString(row, ["role", "subtitle", "description"], ""),
    websiteUrl:
      readString(row, ["website_url", "url", "link"]) || undefined,
    logoUrl:
      readString(row, ["logo_url", "image_url"]) || undefined,
    storagePath:
      readString(row, ["storage_path", "path"]) || undefined,
    displayOrder: readNumber(row, ["display_order", "order_index"], idx + 1),
    createdAt: readString(row, ["created_at"]) || undefined,
  };
}

async function uploadSponsorLogo(
  supabase: SupabaseInstance,
  file: File
): Promise<{ ok: boolean; publicUrl?: string; storagePath?: string; error?: string }> {
  if (!file.type.startsWith("image/")) {
    return {
      ok: false,
      error: "File logo harus berupa gambar (PNG, JPG, WebP, SVG).",
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Ukuran file logo maksimal 5 MB." };
  }

  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();
  const storagePath = `sponsors/${Date.now()}-${sanitizedName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return {
      ok: false,
      error: `Gagal upload logo ke storage: ${uploadError.message}`,
    };
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(storagePath);

  return {
    ok: true,
    publicUrl: urlData.publicUrl,
    storagePath,
  };
}

export async function fetchSponsors(options?: FetchOptions): Promise<{
  sponsors: Sponsor[];
  source: "supabase" | "fallback";
}> {
  return withPublicCache("sponsors", options, async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { sponsors: FALLBACK_SPONSORS, source: "fallback" };
    }

    try {
      const { data, error } = await supabase
        .from("sponsors")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (error || !data || data.length === 0) {
        return { sponsors: FALLBACK_SPONSORS, source: "fallback" };
      }

      const mapped = data.filter(isRecord).map(mapSponsorRow);
      return { sponsors: mapped, source: "supabase" };
    } catch {
      return { sponsors: FALLBACK_SPONSORS, source: "fallback" };
    }
  });
}

export async function prefetchPublicData(): Promise<void> {
  await Promise.allSettled([
    fetchHeroContent(),
    fetchVehicles(),
    fetchTeamMembers(),
    fetchGalleryPosts(),
    fetchSponsors(),
  ]);
}

export async function createSponsor(
  input: SponsorInput
): Promise<{ ok: boolean; sponsor?: Sponsor; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  let uploadedPath: string | undefined;
  let uploadedUrl: string | undefined;

  if (input.logoFile) {
    const uploadRes = await uploadSponsorLogo(supabase, input.logoFile);
    if (!uploadRes.ok || !uploadRes.publicUrl || !uploadRes.storagePath) {
      return {
        ok: false,
        error: uploadRes.error ?? "Gagal mengupload logo sponsor.",
      };
    }
    uploadedPath = uploadRes.storagePath;
    uploadedUrl = uploadRes.publicUrl;
  }

  try {
    const existingCols = await getTableColumns(supabase, "sponsors");
    const finalLogoUrl = uploadedUrl ?? (input.logoUrl?.trim() || null);
    const fields: AdaptiveField[] = [
      { candidates: ["name", "title"], value: input.name.trim() },
      {
        candidates: ["tier", "level", "category"],
        value: input.tier.trim() || "Supporting Partner",
      },
      {
        candidates: ["role", "subtitle", "description"],
        value: input.role.trim(),
      },
      {
        candidates: ["website_url", "url", "link"],
        value: input.websiteUrl?.trim() || null,
      },
      {
        candidates: ["logo_url", "image_url"],
        value: finalLogoUrl,
      },
      {
        candidates: ["storage_path", "path"],
        value: uploadedPath ?? null,
      },
      {
        candidates: ["display_order", "order_index"],
        value:
          typeof input.displayOrder === "number" &&
          Number.isFinite(input.displayOrder)
            ? input.displayOrder
            : 0,
      },
    ];
    const payload = buildAdaptiveRecord(existingCols, fields);

    const { data, error } = await runMutationWithColumnRetry(
      payload,
      (clean) => supabase.from("sponsors").insert(clean).select("*").single(),
      fields
    );

    if (error || !isRecord(data)) {
      if (uploadedPath) {
        await supabase.storage.from(BUCKET_NAME).remove([uploadedPath]);
      }
      return {
        ok: false,
        error: formatSupabaseWriteError(
          error?.message ?? "Gagal menambahkan sponsor.",
          "sponsors"
        ),
      };
    }

    invalidatePublicCache("sponsors");
    return { ok: true, sponsor: mapSponsorRow(data, 0) };
  } catch (err) {
    if (uploadedPath) {
      await supabase.storage.from(BUCKET_NAME).remove([uploadedPath]);
    }
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menambahkan sponsor.",
    };
  }
}

export async function updateSponsor(
  id: string,
  existing: Sponsor,
  input: SponsorInput
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  let newStoragePath: string | undefined;
  let newLogoUrl: string | undefined;

  if (input.logoFile) {
    const uploadRes = await uploadSponsorLogo(supabase, input.logoFile);
    if (!uploadRes.ok || !uploadRes.publicUrl || !uploadRes.storagePath) {
      return {
        ok: false,
        error: uploadRes.error ?? "Gagal mengupload logo baru.",
      };
    }
    newStoragePath = uploadRes.storagePath;
    newLogoUrl = uploadRes.publicUrl;
  }

  const oldPath =
    existing.storagePath ??
    (existing.logoUrl ? extractStoragePath(existing.logoUrl, BUCKET_NAME) : null);

  try {
    const existingCols = await getTableColumns(supabase, "sponsors");
    const fields: AdaptiveField[] = [
      { candidates: ["name", "title"], value: input.name.trim() },
      {
        candidates: ["tier", "level", "category"],
        value: input.tier.trim() || "Supporting Partner",
      },
      {
        candidates: ["role", "subtitle", "description"],
        value: input.role.trim(),
      },
      {
        candidates: ["website_url", "url", "link"],
        value: input.websiteUrl?.trim() || null,
      },
      {
        candidates: ["display_order", "order_index"],
        value:
          typeof input.displayOrder === "number" &&
          Number.isFinite(input.displayOrder)
            ? input.displayOrder
            : existing.displayOrder,
      },
    ];

    if (newLogoUrl && newStoragePath) {
      fields.push(
        { candidates: ["logo_url", "image_url"], value: newLogoUrl },
        { candidates: ["storage_path", "path"], value: newStoragePath }
      );
    } else if (input.removeLogo) {
      fields.push(
        { candidates: ["logo_url", "image_url"], value: null },
        { candidates: ["storage_path", "path"], value: null }
      );
    }

    const payload = buildAdaptiveRecord(existingCols, fields);

    const { error } = await runMutationWithColumnRetry(
      payload,
      (clean) =>
        supabase.from("sponsors").update(clean).eq("id", id).select("id"),
      fields
    );

    if (error) {
      if (newStoragePath) {
        await supabase.storage.from(BUCKET_NAME).remove([newStoragePath]);
      }
      return {
        ok: false,
        error: formatSupabaseWriteError(error.message, "sponsors"),
      };
    }

    if ((newStoragePath || input.removeLogo) && oldPath && oldPath !== newStoragePath) {
      await supabase.storage.from(BUCKET_NAME).remove([oldPath]);
    }

    invalidatePublicCache("sponsors");
    return { ok: true };
  } catch (err) {
    if (newStoragePath) {
      await supabase.storage.from(BUCKET_NAME).remove([newStoragePath]);
    }
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui sponsor.",
    };
  }
}

export async function deleteSponsor(
  sponsor: Sponsor
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("sponsors").delete().eq("id", sponsor.id);
  if (error) {
    return {
      ok: false,
      error: formatSupabaseWriteError(error.message, "sponsors"),
    };
  }

  const path =
    sponsor.storagePath ??
    (sponsor.logoUrl ? extractStoragePath(sponsor.logoUrl, BUCKET_NAME) : null);
  if (path) {
    await supabase.storage.from(BUCKET_NAME).remove([path]);
  }

  invalidatePublicCache("sponsors");
  return { ok: true };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactMessage(
  input: ContactMessageInput
): Promise<{ ok: boolean; error?: string }> {
  const topic = input.topic.trim();
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Nama, email, dan pesan wajib diisi." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Format alamat email tidak valid." };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  try {
    // Public visitors have INSERT-only RLS permission, so never chain .select()
    const { error } = await supabase.from("contact_messages").insert({
      topic: topic || "General Inquiry",
      name,
      email,
      message,
    });

    if (error) {
      return {
        ok: false,
        error: formatSupabaseWriteError(error.message, "contact_messages"),
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal mengirim pesan.",
    };
  }
}

export async function fetchContactMessages(): Promise<{
  messages: ContactMessage[];
  ready: boolean;
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      messages: [],
      ready: false,
      error: "Supabase belum dikonfigurasi.",
    };
  }

  try {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return {
        messages: [],
        ready: false,
        error: formatSupabaseWriteError(error.message, "contact_messages"),
      };
    }

    const mapped = (data ?? [])
      .filter(isRecord)
      .map((row, idx): ContactMessage => ({
        id: readString(row, ["id"], `msg-${idx + 1}`),
        topic: readString(row, ["topic", "subject"], "General"),
        name: readString(row, ["name", "sender_name"], "Visitor"),
        email: readString(row, ["email", "sender_email"], ""),
        message: readString(row, ["message", "body"], ""),
        isRead: Boolean(row.is_read),
        createdAt: readString(row, ["created_at"]) || undefined,
      }));

    return { messages: mapped, ready: true };
  } catch (err) {
    return {
      messages: [],
      ready: false,
      error: err instanceof Error ? err.message : "Gagal memuat pesan masuk.",
    };
  }
}

export async function markContactMessageRead(
  id: string,
  isRead: boolean
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) {
    return {
      ok: false,
      error: formatSupabaseWriteError(error.message, "contact_messages"),
    };
  }
  return { ok: true };
}

export async function deleteContactMessage(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase belum dikonfigurasi." };
  }

  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) {
    return {
      ok: false,
      error: formatSupabaseWriteError(error.message, "contact_messages"),
    };
  }
  return { ok: true };
}

