import { AREAS, CITIES, DISHES, SPOT_WORDS, type Entry } from "./places";
import type { Analysis, Confidence, Platform, ReelInput } from "./types";

/**
 * Free mode: reads the reel link + caption text and makes a best guess.
 * No AI, no API key, no cost. It is deliberately honest: when it can't tell,
 * it says so and lets the user fill the gap.
 *
 * Later, an AI engine (Claude or Gemini) can replace this behind the same
 * `analyzeReel` function in ./analyze.ts without touching the screens.
 */

export function detectPlatform(url: string): Platform {
  const u = url.trim().toLowerCase();
  if (!u) return "none";
  if (u.includes("instagram.com") || u.includes("instagr.am")) return "instagram";
  if (u.includes("youtube.com") || u.includes("youtu.be")) return "youtube";
  if (u.includes("facebook.com") || u.includes("fb.watch")) return "facebook";
  return "other";
}

/** Pull the first link out of shared text (share sheets often send "caption + link" together). */
export function extractUrl(text: string): string {
  const m = text.match(/https?:\/\/[^\s]+/i);
  return m ? m[0].replace(/[)\].,!?]+$/, "") : "";
}

function findEntry(text: string, list: Entry[]): { entry: Entry; alias: string } | null {
  let best: { entry: Entry; alias: string } | null = null;
  for (const entry of list) {
    for (const alias of entry.aliases) {
      if (containsWord(text, alias)) {
        // Prefer the longest (most specific) match: "kakinada kaja" over "kaja".
        if (!best || alias.length > best.alias.length) best = { entry, alias };
      }
    }
  }
  return best;
}

/** Word-ish match. Latin aliases need word boundaries; Telugu/Hindi script uses plain contains. */
function containsWord(text: string, alias: string): boolean {
  if (/^[\x00-\x7f]+$/.test(alias)) {
    const esc = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${esc}([^a-z0-9]|$)`, "i").test(text);
  }
  return text.includes(alias);
}

function titleCase(s: string): string {
  return s
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .trim();
}

/** "@raju_gari_dhaba" → "Raju Gari Dhaba". Skips handles that look like the creator, not the shop. */
function handleToName(handle: string): string {
  return titleCase(handle.replace(/^@/, "").replace(/[._]+/g, " ").replace(/\d+$/, ""));
}

const CREATOR_HINTS = ["food", "foodie", "vlog", "eats", "explore", "blogger", "diaries", "tales", "official", "reels", "tv"];

function findSpot(caption: string): { spot: string; reason: string } | null {
  const lines = caption.split(/\n+/).map((l) => l.trim()).filter(Boolean);

  // 1. A 📍 line is the strongest signal creators use.
  for (const line of lines) {
    const pin = line.match(/📍\s*[:\-–]?\s*(.+)/u);
    if (pin) {
      const value = pin[1].replace(/#\S+/g, "").trim();
      if (value) return { spot: value.split(/[,|]/)[0].trim(), reason: `Found a 📍 pin in the caption: "${truncate(value)}"` };
    }
  }

  // 2. "Location:" / "Place:" / "Address:" / "Spot:" labels.
  for (const line of lines) {
    const lab = line.match(/^(?:location|place|spot|address|shop|restaurant|where)\s*[:\-–]\s*(.+)/i);
    if (lab) return { spot: lab[1].split(/[,|]/)[0].replace(/#\S+/g, "").trim(), reason: `Caption says "${truncate(line)}"` };
  }

  // 3. A phrase ending in a shop word: "Sri Sai Tiffins", "Raju Gari Dhaba".
  const words = SPOT_WORDS.filter((w) => /^[\x00-\x7f]+$/.test(w)).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    `((?:[A-Z][\\w'&]*\\s+){1,4}(?:${words
      .flatMap((w) => [w, titleCase(w), w.toUpperCase()])
      .map((w) => w.replace(/\s+/g, "\\s+"))
      .join("|")}))\\b`,
  );
  for (const line of lines) {
    const m = line.replace(/#\S+/g, "").match(pattern);
    if (m) {
      const candidate = m[1].trim();
      if (candidate.split(/\s+/).length >= 2) return { spot: titleCase(candidate), reason: `Looks like a shop name: "${candidate}"` };
    }
  }

  // 4. An @mention that doesn't look like the creator's own handle.
  const handles = caption.match(/@[\w.]{3,}/g) ?? [];
  const shop = handles.find((h) => !CREATOR_HINTS.some((c) => h.toLowerCase().includes(c)));
  if (shop) return { spot: handleToName(shop), reason: `Tagged account ${shop} looks like the spot` };

  return null;
}

function truncate(s: string, n = 48) {
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}

export function parseReel(input: ReelInput): Analysis {
  const url = input.url.trim() || extractUrl(input.caption);
  const caption = input.caption.replace(url, " ").trim();
  const text = caption.toLowerCase();
  const reasons: string[] = [];

  const dishHit = findEntry(text, DISHES);
  if (dishHit) reasons.push(`Spotted "${dishHit.alias}" in the caption → ${dishHit.entry.name}`);

  const areaHit = AREAS
    .flatMap((a) => a.aliases.map((alias) => ({ a, alias })))
    .filter(({ alias }) => containsWord(text, alias))
    .sort((x, y) => y.alias.length - x.alias.length)[0];

  let cityHit = findEntry(text, CITIES);
  let city = cityHit?.entry.name ?? "";
  if (cityHit) reasons.push(`City mentioned: "${cityHit.alias}"`);
  if (cityHit && areaHit) reasons.push(`Area mentioned: ${areaHit.a.name}`);
  if (!city && areaHit) {
    city = areaHit.a.city;
    reasons.push(`${areaHit.a.name} is in ${city}`);
    cityHit = null;
  }

  const spotHit = findSpot(caption);
  if (spotHit) reasons.push(spotHit.reason);

  const score = (dishHit ? 1 : 0) + (spotHit ? 1.5 : 0) + (city ? 1 : 0);
  const confidence: Confidence = score >= 3 ? "high" : score >= 1.5 ? "medium" : "low";

  if (!caption) reasons.push("No caption pasted, so there was nothing to read yet");
  else if (!dishHit && !spotHit && !city) reasons.push("Couldn't find a dish, spot or city in the caption");

  return {
    dish: dishHit?.entry.name ?? "",
    spot: spotHit?.spot ?? "",
    area: areaHit?.a.name ?? "",
    city,
    confidence,
    reasons,
    platform: detectPlatform(url),
    engine: "free-parser",
  };
}
