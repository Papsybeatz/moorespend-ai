import { z } from "zod";

const violationCategories = [
  "travel",
  "events",
  "marketing",
  "consulting",
  "software",
  "equipment",
];

export const ComplianceReasonInput = z.object({
  category: z.string(),
  grantName: z.string(),
  restrictedCategories: z.array(z.string()),
  amount: z.number(),
  vendor: z.string(),
});

export type ComplianceReasonInputType = z.infer<typeof ComplianceReasonInput>;

export function sanitizeExpenseForLLM(expense: Record<string, unknown>) {
  return {
    vendor: typeof expense.vendor === "string" ? expense.vendor : "unknown-vendor",
    amount: typeof expense.amount === "number" ? expense.amount : 0,
    category: typeof expense.category === "string" ? expense.category : "uncategorized",
    date: typeof expense.date === "string" ? expense.date : new Date().toISOString(),
    payment_method:
      typeof expense.payment_method === "string" ? expense.payment_method : "not-specified",
    line_items:
      Array.isArray(expense.line_items) && expense.line_items.length > 0
        ? expense.line_items
        : "no line items captured",
  };
}

export function generateComplianceReason(input: ComplianceReasonInputType) {
  const normalizedCategory = input.category.toLowerCase();
  const isRestricted = input.restrictedCategories.some(
    (category) => category.toLowerCase() === normalizedCategory,
  );

  if (!isRestricted) {
    return "Expense aligns with the active grant scope and does not violate the restricted categories policy.";
  }

  const matchType = violationCategories.includes(normalizedCategory)
    ? `Category "${input.category}" is explicitly restricted by ${input.grantName}.`
    : `The expense category "${input.category}" falls within the restricted use policy for ${input.grantName}.`;

  return `${matchType} Amount $${input.amount.toFixed(2)} for ${input.vendor} should be reviewed or reallocated before final approval.`;
}
