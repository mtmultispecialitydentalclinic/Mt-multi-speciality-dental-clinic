import { NextResponse } from "next/server";
import { configureCloudinary } from "@/lib/cloudinary";
import { requireAdminUser } from "@/lib/supabase/server";

export async function DELETE(request: Request) {
  try {
    const auth = await requireAdminUser();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      public_id?: string;
      resource_type?: "image" | "video";
    };

    if (!body.public_id) {
      return NextResponse.json({ error: "public_id is required" }, { status: 400 });
    }

    const cloudinary = configureCloudinary();
    await cloudinary.uploader.destroy(body.public_id, {
      resource_type: body.resource_type || "image",
    });

    await auth.supabase.from("media_assets").delete().eq("public_id", body.public_id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Cloudinary delete error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
