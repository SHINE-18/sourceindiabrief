import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json(
    { error: "Please arrange drawing transfer with our team after submitting your RFQ." },
    { status: 410 }
  );
}
