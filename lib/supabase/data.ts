import {
  DEFAULT_HERO_CONTENT,
  FALLBACK_GALLERY_POSTS,
  FALLBACK_TEAM_MEMBERS,
  FALLBACK_VEHICLES,
} from "@/lib/fallback-data";
import type {
  GalleryPost,
  HeroContent,
  HeroContentResult,
  SiteContentSchemaMode,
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

export async function fetchHeroContent(): Promise<HeroContentResult> {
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
}

export async function updateHeroContent(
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

type SupabaseInstance = NonNullable<ReturnType<typeof getSupabaseClient>>;

function formatSupabaseWriteError(message: string, table: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("row-level security") || lower.includes("permission denied")) {
    return `${message} — Aktifkan RLS policy WRITE untuk role authenticated pada tabel "${table}" di Supabase SQL Editor.`;
  }
  return message;
}

function extractMissingColumn(message: string): string | null {
  const postgrestMatch = /Could not find the '([^']+)' column/.exec(message);
  if (postgrestMatch?.[1]) return postgrestMatch[1];
  const pgMatch = /column "([^"]+)" of relation/.exec(message);
  if (pgMatch?.[1]) return pgMatch[1];
  return null;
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
  fields: Array<{ candidates: string[]; value: unknown }>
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
  ) => PromiseLike<{ data: T | null; error: { message: string } | null }>
): Promise<{ data: T | null; error: { message: string } | null }> {
  const currentPayload: RawRecord = { ...initialPayload };

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const result = await executor(currentPayload);
    if (!result.error) return result;

    const missingCol = extractMissingColumn(result.error.message);
    if (missingCol && missingCol in currentPayload) {
      delete currentPayload[missingCol];
      if (Object.keys(currentPayload).length === 0) {
        return result;
      }
      continue;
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

export async function fetchVehicles(): Promise<{
  vehicles: Vehicle[];
  source: "supabase" | "fallback";
}> {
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
}

export async function fetchTeamMembers(): Promise<{
  members: TeamMember[];
  source: "supabase" | "fallback";
}> {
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
}

export async function fetchGalleryPosts(): Promise<{
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}> {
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
    const payload = buildAdaptiveRecord(existingCols, [
      { candidates: ["title", "name", "heading"], value: input.title.trim() },
      {
        candidates: ["category", "tag", "type"],
        value: input.category.trim() || "Pool Test",
      },
      {
        candidates: ["caption", "description", "summary", "notes"],
        value: input.caption.trim(),
      },
    ]);

    const { error } = await runMutationWithColumnRetry(payload, (clean) =>
      supabase.from("gallery_posts").update(clean).eq("id", id).select("id")
    );

    return error
      ? { ok: false, error: formatSupabaseWriteError(error.message, "gallery_posts") }
      : { ok: true };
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
    const payload = buildAdaptiveRecord(existingCols, [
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
    ]);

    const { data, error } = await runMutationWithColumnRetry(payload, (clean) =>
      supabase.from("vehicles").insert(clean).select("*").single()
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
    const payload = buildAdaptiveRecord(existingCols, [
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
    ]);

    const { error } = await runMutationWithColumnRetry(payload, (clean) =>
      supabase.from("vehicles").update(clean).eq("id", id).select("id")
    );

    return error
      ? { ok: false, error: formatSupabaseWriteError(error.message, "vehicles") }
      : { ok: true };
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
    const payload = buildAdaptiveRecord(existingCols, [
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
    ]);

    const { data, error } = await runMutationWithColumnRetry(payload, (clean) =>
      supabase.from("team_members").insert(clean).select("*").single()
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
    const payload = buildAdaptiveRecord(existingCols, [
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
    ]);

    const { error } = await runMutationWithColumnRetry(payload, (clean) =>
      supabase.from("team_members").update(clean).eq("id", id).select("id")
    );

    return error
      ? { ok: false, error: formatSupabaseWriteError(error.message, "team_members") }
      : { ok: true };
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
  return { ok: true };
}

