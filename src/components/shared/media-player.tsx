"use client";
import Image from "next/image";
import type { MediaItem } from "@/config";

export function MediaPlayer({ item }: { item: MediaItem }) {
  if (item.type === "youtube") {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${item.id}`}
          title={item.title || "Project video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (item.type === "video") {
    return (
      <video
        controls
        poster={item.poster}
        className="w-full rounded-2xl border border-border"
      >
        <source src={item.src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  }

  // image or analytics
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border">
      <Image
        src={item.src}
        alt={item.alt ?? "Project media"}
        fill
        className="object-cover"
        sizes="(max-width:768px) 100vw, 50vw"
      />
    </div>
  );
}