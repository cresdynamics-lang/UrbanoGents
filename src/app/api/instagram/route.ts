import { NextResponse } from "next/server";
import { getInstagramFeed, isInstagramConfigured } from "@/lib/instagram";

/** Debug / optional client use — returns latest IG posts (cached 30m). */
export async function GET() {
  if (!isInstagramConfigured()) {
    return NextResponse.json({
      configured: false,
      posts: [],
      hint: "Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID in .env",
    });
  }

  const posts = await getInstagramFeed(8);
  return NextResponse.json({ configured: true, posts });
}
