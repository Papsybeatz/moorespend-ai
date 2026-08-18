import { z } from "zod";
import { logAgentStep } from "@/lib/supabase";
import { InsightSummarySchema } from "@/agents/schemas";

export const insightAgentInput = z.object({
  grantId: z.string(),
  totalSpent: z.number(),
  budget: z.number(),
  violationCount: z.number(),
});

export type InsightAgentInput = z.infer<typeof insightAgentInput>;

export async function runInsightAgent(input: InsightAgentInput) {
  await logAgentStep("insight-agent", "started", { grantId: input.grantId, totalSpent: input.totalSpent });

  const burnRate = input.totalSpent / input.budget;
  const riskLevel = input.violationCount > 2 ? "high" : input.violationCount > 0 ? "medium" : "low";

  const summary =
    riskLevel === "high"
      ? "Burn rate is elevated and non-compliant spend is material. Consider reallocation or pre-approval review before the next check cycle."
      : riskLevel === "medium"
        ? "Utilization is stable, but flagged expenses require monitoring to prevent drift beyond grant rules."
        : "Spend remains well aligned to grant objectives with no significant compliance breaches detected.";

  const payload = {
    grant_id: input.grantId,
    summary,
    risk_level: riskLevel,
    burn_rate: Number(burnRate.toFixed(2)),
  };

  const parsed = InsightSummarySchema.parse(payload);
  await logAgentStep("insight-agent", "success", parsed, "success");

  return parsed;
}
