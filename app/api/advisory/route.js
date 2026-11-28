import { NextResponse } from "next/server";
import { getCropAdvisory } from "@/lib/gemini";

export async function POST(request) {
  try {
    const body = await request.json();
    const transcript = (body?.transcript || "").trim();
    const language = body?.language || "hi-IN";
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!transcript) {
      return NextResponse.json(
        { error: "Transcript is required" },
        { status: 400 }
      );
    }

    const advisory = await getCropAdvisory({ transcript, language, history });

    return NextResponse.json(advisory);
  } catch (error) {
    console.error("Advisory route error:", error);
    return NextResponse.json(
      { error: "Failed to generate crop advisory" },
      { status: 500 }
    );
  }
}
