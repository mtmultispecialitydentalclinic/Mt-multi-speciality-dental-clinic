import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/server";

export async function POST() {
  const auth = await requireAdminUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("public-site-data", "max");
  revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: true });
}
