"use client";

import React, { useMemo, useState } from "react";
import { BeforeAfterSlider } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import type { GalleryItem } from "@/types/database";

export function GalleryGridClient({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return ["All", ...cats];
  }, [items]);

  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-dashed border-[#E5E8EC] p-14 text-center">
        <p className="font-semibold text-[#1F2428]">No gallery items uploaded yet</p>
        <p className="text-sm text-[#5C6570] mt-1">
          Upload clinic photos, videos, or before-and-after pairs in Admin → Gallery & Media.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeCategory === cat
                ? "bg-[#1F2428] text-white"
                : "bg-white text-[#5C6570] border border-[#E5E8EC] hover:border-[#A8E62D]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="space-y-3">
            {item.media_type === "before_after" &&
            item.before_image_url &&
            item.after_image_url ? (
              <BeforeAfterSlider
                beforeUrl={getOptimizedCloudinaryUrl(item.before_image_url, { width: 900 })}
                afterUrl={getOptimizedCloudinaryUrl(item.after_image_url, { width: 900 })}
                title={item.title}
              />
            ) : item.media_type === "video" && item.media_url ? (
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#1F2428]">
                <video
                  src={item.media_url}
                  controls
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#E5E8EC]">
                {item.media_url && (
                  <img
                    src={getOptimizedCloudinaryUrl(item.media_url, { width: 900 })}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
            )}
            <div className="px-1">
              <span className="text-xs font-semibold text-[#5A8F00]">{item.category}</span>
              <h3 className="font-bold text-base text-[#1F2428]">{item.title}</h3>
              {item.description && (
                <p className="text-xs text-[#5C6570] mt-0.5">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
