import { z } from "zod";
import { logAgentStep } from "@/lib/supabase";
import { StructuredExpenseSchema } from "@/agents/schemas";

export const structuringAgentInput = z.object({
  vendor: z.string(),
  amount: z.number(),
  category: z.string(),
  date: z.string(),
  payment_method: z.string().optional(),
  line_items: z.array(
    z.object({
      description: z.string(),
      quantity: z.number().optional(),
      amount: z.number(),
    }),
  ),
});

export type StructuringInput = z.infer<typeof structuringAgentInput>;

export async function runStructuringAgent(input: StructuringInput) {
  await logAgentStep("structuring-agent", "started", { vendor: input.vendor, amount: input.amount });

  const normalizedCategory = input.category.toLowerCase().replace(/\s+/g, "-");
  const anomalies = [] as string[];
  const missingFields = [] as string[];

  if (input.amount > 5000) anomalies.push("High-value spend warrants review");
  if (!input.payment_method) missingFields.push("payment_method");

  const payload = {
    vendor: input.vendor,
    amount: input.amount,
    category: normalizedCategory,
    date: input.date,
    payment_method: input.payment_method ?? "unclassified",
    line_items: input.line_items,
    anomalies,
    missing_fields: missingFields,
  };

  const parsed = StructuredExpenseSchema.parse(payload);

  await logAgentStep("structuring-agent", "success", parsed, "success");

  return parsed;
}
