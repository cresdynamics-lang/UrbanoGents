/**
 * Instagram Graph API feed for Urbano Gents storefront.
 *
 * Requires a Professional (Business/Creator) Instagram account + Meta app token.
 * Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID in .env
 *
 * API: GET https://graph.instagram.com/{IG_USER_ID}/media
 * (also works with graph.facebook.com when using Facebook Login tokens)
 */

export type InstagramMedia = {
  id: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | string;
  /** Best URL to show in the grid (image, video file, or carousel cover) */
  mediaUrl: string;
  /** Poster for videos */
  thumbnailUrl?: string | null;
  permalink: string;
  caption?: string | null;
  timestamp?: string | null;
};

const FIELDS =
  "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}";

function configured() {
  return Boolean(
    process.env.INSTAGRAM_ACCESS_TOKEN?.trim() &&
      process.env.INSTAGRAM_USER_ID?.trim()
  );
}

function graphHost() {
  // Instagram Login tokens → graph.instagram.com
  // Facebook Login / Page tokens → graph.facebook.com
  const host = process.env.INSTAGRAM_GRAPH_HOST?.trim();
  if (host) return host.replace(/\/$/, "");
  return "https://graph.instagram.com";
}

function apiVersion() {
  return process.env.INSTAGRAM_API_VERSION?.trim() || "v21.0";
}

type RawMedia = {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  children?: {
    data?: Array<{
      media_type?: string;
      media_url?: string;
      thumbnail_url?: string;
    }>;
  };
};

function normalize(item: RawMedia): InstagramMedia | null {
  const mediaType = item.media_type || "IMAGE";
  let mediaUrl = item.media_url;
  let thumbnailUrl = item.thumbnail_url || null;

  if ((!mediaUrl || mediaType === "CAROUSEL_ALBUM") && item.children?.data?.length) {
    const first = item.children.data[0];
    mediaUrl = mediaUrl || first.media_url;
    thumbnailUrl = thumbnailUrl || first.thumbnail_url || null;
  }

  if (!mediaUrl || !item.permalink) return null;

  return {
    id: item.id,
    mediaType,
    mediaUrl,
    thumbnailUrl,
    permalink: item.permalink,
    caption: item.caption || null,
    timestamp: item.timestamp || null,
  };
}

/** Fetch latest posts from Instagram. Returns [] if not configured or on error. */
export async function getInstagramFeed(limit = 8): Promise<InstagramMedia[]> {
  if (!configured()) return [];

  const token = process.env.INSTAGRAM_ACCESS_TOKEN!.trim();
  const userId = process.env.INSTAGRAM_USER_ID!.trim();
  const url = new URL(
    `${graphHost()}/${apiVersion()}/${userId}/media`
  );
  url.searchParams.set("fields", FIELDS);
  url.searchParams.set("limit", String(Math.min(Math.max(limit, 1), 24)));
  url.searchParams.set("access_token", token);

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 1800 }, // 30 min — new IG posts appear without redeploy
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[instagram] feed error", res.status, body.slice(0, 400));
      return [];
    }

    const json = (await res.json()) as { data?: RawMedia[] };
    const items = (json.data || [])
      .map(normalize)
      .filter((x): x is InstagramMedia => Boolean(x));

    return items.slice(0, limit);
  } catch (err) {
    console.error("[instagram] fetch failed", err);
    return [];
  }
}

export function isInstagramConfigured() {
  return configured();
}
