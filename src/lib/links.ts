import type { Analysis } from "./types";

/**
 * Action links. None of these need an API key.
 *
 * - Google Maps uses the official "Maps URLs" search format, which also opens
 *   the Maps app on phones.
 * - Zomato and Swiggy have no public deep-link API. These open their own search
 *   pages for the spot. On phones with the app installed they may open the app.
 *   NOT YET VERIFIED on real devices: test before launch and adjust here.
 */

const ZOMATO_CITY_SLUG: Record<string, string> = {
  Visakhapatnam: "vizag",
  Kakinada: "kakinada",
  Rajahmundry: "rajahmundry",
  Vijayawada: "vijayawada",
  Guntur: "guntur",
  Hyderabad: "hyderabad",
  Eluru: "eluru",
  Bhimavaram: "bhimavaram",
  Vizianagaram: "vizianagaram",
};

function placeQuery(a: Pick<Analysis, "dish" | "spot" | "area" | "city">): string {
  if (a.spot) return [a.spot, a.area, a.city].filter(Boolean).join(", ");
  const where = [a.area, a.city].filter(Boolean).join(", ");
  if (a.dish) return where ? `${a.dish} in ${where}` : a.dish;
  return where;
}

export function mapsLink(a: Pick<Analysis, "dish" | "spot" | "area" | "city">): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery(a) || "food near me")}`;
}

export function zomatoLink(a: Pick<Analysis, "dish" | "spot" | "area" | "city">): string {
  const slug = ZOMATO_CITY_SLUG[a.city];
  const q = encodeURIComponent(a.spot || a.dish || "");
  return slug ? `https://www.zomato.com/${slug}/restaurants?q=${q}` : `https://www.zomato.com/search?q=${q}`;
}

export function swiggyLink(a: Pick<Analysis, "dish" | "spot" | "area" | "city">): string {
  return `https://www.swiggy.com/search?query=${encodeURIComponent(a.spot || a.dish || "")}`;
}
