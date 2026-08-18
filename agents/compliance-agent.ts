import { z } from "zod";
import { logAgentStep } from "@/lib/supabase";
import { ComplianceResultSchema } from "@/agents/schemas";
import { generateComplianceReason } from "@/lib/ai";

export const complianceAgentInput = z.object({
  expense: z.object({
    id: z.string().optional(),
    vendor: z.string(),
    amount: z.number(),
    category: z.string(),
    date: z.string(),
    grant_id: z.string().nullable().optional(),
  }),
  grant: z
    .object({
      id: z.string(),
      name: z.string(),
      total_amount: z.number(),
      restricted_categories: z.array(z.string()),
      start_date: z.string(),
      end_date: z.string(),
    })
    .nullable(),
});

export type ComplianceAgentInput = z.infer<typeof complianceAgentInput>;

export async function runComplianceAgent(input: ComplianceAgentInput) {
  await logAgentStep("compliance-agent", "started", { expenseId: input.expense.id, grantId: input.grant?.id ?? null });

  const grant = input.grant;
  if (!grant) {
    const allowed = {
      expense_id: input.expense.id,
      grant_id: null,
      compliance_flag: true,
      compliance_reason: "No active grant is assigned; expense is outside restricted grant scope.",
    };

    const parsed = ComplianceResultSchema.parse(allowed);
    await logAgentStep("compliance-agent", "success", parsed, "success");
    return parsed;
  }

  const category = input.expense.category.toLowerCase();
  const restricted = grant.restricted_categories.map((item) => item.toLowerCase());
  const isRestricted = restricted.includes(category);

  const result = {
    expense_id: input.expense.id,
    grant_id: grant.id,
    compliance_flag: !isRestricted,
    compliance_reason: isRestricted
      ? generateComplianceReason({
          category: input.expense.category,
          grantName: grant.name,
          restrictedCategories: grant.restricted_categories,
          amount: input.expense.amount,
          vendor: input.expense.vendor,
        })
      : "Expense aligns with the grant restrictions and has passed compliance review.",
  };

  const parsed = ComplianceResultSchema.parse(result);
  await logAgentStep("compliance-agent", "success", parsed, "success");
  return parsed;
}
