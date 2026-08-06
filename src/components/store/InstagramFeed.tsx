"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { InstagramMedia } from "@/lib/instagram";

export function InstagramFeed({
  posts,
  profileUrl,
  followerCallout,
}: {
  posts: InstagramMedia[];
  profileUrl: string;
  followerCallout?: string;
}) {
  const hasFeed = posts.length > 0;

  return (
    <section className="bg-[var(--color-bg-offwhite)] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6 text-center">
        <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium mb-2">
          Worn in the wild
        </h2>
        <p className="text-[var(--color-text-muted)] text-sm mb-8 max-w-md mx-auto tracking-[0.02em]">
          Latest from Instagram — fits, drops, and real light.
          {followerCallout ? ` ${followerCallout}.` : ""}
        </p>

        {hasFeed ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-8">
            {posts.map((post) => (
              <InstagramTile key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="mb-8 mx-auto max-w-lg border border-dashed border-black/15 px-6 py-10 text-sm text-[var(--color-text-muted)]">
            Connect Instagram in your environment to show live posts here.
            Until then, follow the profile for new drops.
          </div>
        )}

        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline px-7 py-3 text-xs"
        >
          Follow Us On Instagram
        </a>
      </div>
    </section>
  );
}

function InstagramTile({ post }: { post: InstagramMedia }) {
  const isVideo = post.mediaType === "VIDEO";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function onEnter() {
    if (!isVideo || !videoRef.current) return;
    videoRef.current.play().then(() => setPlaying(true)).catch(() => {});
  }

  function onLeave() {
    if (!isVideo || !videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setPlaying(false);
  }

  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noreferrer"
      className="relative aspect-square overflow-hidden bg-black group block"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-label={post.caption?.slice(0, 80) || "View on Instagram"}
    >
      {isVideo ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.thumbnailUrl || post.mediaUrl}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-0" : "opacity-100"
            }`}
          />
          <video
            ref={videoRef}
            src={post.mediaUrl}
            muted
            playsInline
            loop
            preload="metadata"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
          {!playing && (
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white">
                <Play className="h-4 w-4 fill-white ml-0.5" strokeWidth={0} />
              </span>
            </span>
          )}
        </>
      ) : (
        // Instagram CDN hosts vary — native img avoids Next remotePatterns churn
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.mediaUrl}
          alt={post.caption?.slice(0, 120) || "Instagram post"}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      )}
      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
    </a>
  );
}
