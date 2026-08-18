import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "MooreSpend AI",
    status: "operational",
    features: [
      "AI receipt extraction",
      "Grant compliance checks",
      "Agentic insight summaries",
    ],
  });
}
