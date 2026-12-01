import { NextResponse } from "next/server";
import { uploadUrlRequestSchema } from "@/lib/rfq/schema";
import { createSignedUploadTargets } from "@/lib/rfq/supabase-adapter";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = uploadUrlRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "One or more files do not meet size or format limits.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const targets = await createSignedUploadTargets(parsed.data.files);
    return NextResponse.json({ targets });
  } catch (err) {
    console.error("Upload URL generation error:", err);
    return NextResponse.json(
      { error: "Unable to prepare file upload right now. Please try again." },
      { status: 500 }
    );
  }
}

