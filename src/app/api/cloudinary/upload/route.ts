import { NextResponse } from "next/server";
import { configureCloudinary } from "@/lib/cloudinary";
import { requireAdminUser } from "@/lib/supabase/server";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB

export async function POST(request: Request) {
  try {
    const auth = await requireAdminUser();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "general").replace(/[^a-zA-Z0-9_-]/g, "");
    const title = formData.get("title") ? String(formData.get("title")) : null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
    const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: JPG, PNG, WebP, AVIF, SVG, MP4, WebM." },
        { status: 400 }
      );
    }

    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File too large. Max size is ${isVideo ? "50MB" : "10MB"}.` },
        { status: 400 }
      );
    }

    const cloudinary = configureCloudinary();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise<{
      secure_url: string;
      public_id: string;
      width?: number;
      height?: number;
      bytes?: number;
      format?: string;
      resource_type: "image" | "video";
    }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        isVideo
          ? {
              folder: `mt-dental-clinic/${folder}`,
              resource_type: "video",
              eager: [{ quality: "auto:good", fetch_format: "auto" }],
              eager_async: true,
            }
          : {
              folder: `mt-dental-clinic/${folder}`,
              resource_type: "image",
              transformation: [
                { width: 2400, crop: "limit" },
                { quality: "auto:best", fetch_format: "auto" },
              ],
            },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error("Upload failed"));
          } else {
            resolve({
              secure_url: result.secure_url,
              public_id: result.public_id,
              width: result.width,
              height: result.height,
              bytes: result.bytes,
              format: result.format,
              resource_type: isVideo ? "video" : "image",
            });
          }
        }
      );
      stream.end(buffer);
    });

    await auth.supabase.from("media_assets").insert({
      title: title || file.name,
      folder,
      resource_type: uploadResult.resource_type,
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
      width: uploadResult.width ?? null,
      height: uploadResult.height ?? null,
      bytes: uploadResult.bytes ?? null,
      format: uploadResult.format ?? null,
    });

    return NextResponse.json({
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
      resource_type: uploadResult.resource_type,
      width: uploadResult.width,
      height: uploadResult.height,
    });
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
