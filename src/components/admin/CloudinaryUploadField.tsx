"use client";

import React, { useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";

interface CloudinaryUploadFieldProps {
  label: string;
  folder: string;
  value: string | null | undefined;
  publicId?: string | null;
  accept?: string;
  resourceType?: "image" | "video";
  onChange: (url: string | null, publicId: string | null) => void;
}

const ONE_MB = 1024 * 1024;

async function compressImageIfNeeded(file: File): Promise<File> {
  if (file.size <= ONE_MB || file.type === "image/svg+xml" || !file.type.startsWith("image/")) {
    return file;
  }

  return new Promise<File>((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1920;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(file);
      ctx.drawImage(img, 0, 0, width, height);

      const outputMime = file.type === "image/png" ? "image/webp" : "image/jpeg";
      const ext = outputMime === "image/webp" ? "webp" : "jpg";
      const baseName = file.name.replace(/\.[^.]+$/, "");

      let quality = 0.88;
      let blob: Blob | null = null;
      while (quality >= 0.55) {
        blob = await new Promise<Blob | null>((res) =>
          canvas.toBlob((b) => res(b), outputMime, quality)
        );
        if (!blob || blob.size <= ONE_MB) break;
        quality -= 0.1;
      }

      if (blob && blob.size < file.size) {
        resolve(new File([blob], `${baseName}.${ext}`, { type: outputMime }));
      } else {
        resolve(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export function CloudinaryUploadField({
  label,
  folder,
  value,
  publicId,
  accept = "image/*",
  resourceType = "image",
  onChange,
}: CloudinaryUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile) return;
    setError(null);
    setUploading(true);

    try {
      // Fire-and-forget previous asset deletion so upload starts immediately
      if (publicId) {
        fetch("/api/cloudinary/delete", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ public_id: publicId, resource_type: resourceType }),
        }).catch(() => {});
      }

      const fileToUpload =
        resourceType === "image" ? await compressImageIfNeeded(rawFile) : rawFile;

      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("folder", folder);

      const res = await fetch("/api/cloudinary/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        onChange(data.url, data.public_id);
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemove() {
    if (publicId) {
      await fetch("/api/cloudinary/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ public_id: publicId, resource_type: resourceType }),
      }).catch(() => {});
    }
    onChange(null, null);
  }

  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold text-[#1F2428]">{label}</span>

      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-[#E5E8EC] bg-[#F5F6F7] p-2 flex items-center gap-3">
          {resourceType === "video" ? (
            <video src={value} className="w-24 h-16 rounded-xl object-cover bg-black" />
          ) : (
            <img src={value} alt={label} className="w-20 h-16 rounded-xl object-cover bg-white" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[#1F2428] truncate">Uploaded to Cloudinary</p>
            <div className="flex items-center gap-2 mt-1.5">
              <label className="cursor-pointer text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-[#E5E8EC] hover:border-[#A8E62D]">
                {uploading ? "Uploading..." : "Replace"}
                <input
                  type="file"
                  accept={accept}
                  onChange={handleFileChange}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 px-2 py-1 rounded-lg hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <label className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[#E5E8EC] bg-[#F5F6F7] hover:border-[#A8E62D] hover:bg-[#F3FCE3]/40 transition-colors p-4 cursor-pointer text-xs font-semibold text-[#5C6570]">
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#5A8F00]" />
              <span>Uploading to Cloudinary...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 text-[#5A8F00]" />
              <span>Upload {resourceType === "video" ? "Video" : "Image"}</span>
            </>
          )}
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      )}

      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
}
