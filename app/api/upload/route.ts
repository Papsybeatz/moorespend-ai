import { NextResponse } from "next/server";
import { z } from "zod";
import { runVisionExtractionAgent } from "@/agents/vision-agent";
import { runStructuringAgent } from "@/agents/structuring-agent";

const uploadRequestSchema = z.object({
  fileName: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = uploadRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid upload payload" }, { status: 400 });
  }

  const extracted = await runVisionExtractionAgent(parsed.data);
  const structured = await runStructuringAgent({
    vendor: extracted.vendor,
    amount: extracted.amount,
    category: extracted.category,
    date: extracted.date,
    payment_method: extracted.payment_method,
    line_items: extracted.line_items,
  });

  return NextResponse.json({
    extracted,
    structured,
    message: "Receipt parsed and normalized successfully.",
  });
}
