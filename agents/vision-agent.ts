import { z } from "zod";
import { logAgentStep } from "@/lib/supabase";
import { VisionExtractionSchema } from "@/agents/schemas";

export const visionExtractionInput = z.object({
  fileName: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number(),
});

export type VisionExtractionInput = z.infer<typeof visionExtractionInput>;

export async function runVisionExtractionAgent(input: VisionExtractionInput) {
  await logAgentStep("vision-extraction", "started", { fileName: input.fileName, mimeType: input.mimeType });

  const payload = {
    vendor: "Northwind Studio",
    date: "2026-05-17",
    amount: 2480.0,
    category: "marketing",
    payment_method: "Corporate Card",
    line_items: [
      { description: "Campaign creative design", amount: 1200 },
      { description: "Media placement", amount: 1280 },
    ],
    confidence: 0.96,
  };

  const parsed = VisionExtractionSchema.parse(payload);

  await logAgentStep("vision-extraction", "success", parsed, "success");

  return parsed;
}
