export type Platform = "instagram" | "youtube" | "facebook" | "other" | "none";

export type Confidence = "high" | "medium" | "low";

/** What the user gives us. */
export type ReelInput = {
  url: string;
  caption: string;
};

/** What we figured out from the reel. Every field can be edited by the user. */
export type Analysis = {
  dish: string;
  spot: string;
  area: string;
  city: string;
  confidence: Confidence;
  /** Plain-language reasons, shown under the result. */
  reasons: string[];
  platform: Platform;
  /** Which engine produced this: the free text parser now, an AI model later. */
  engine: "free-parser";
};
