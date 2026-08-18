import { NextResponse } from "next/server";
import { z } from "zod";
import { generateComplianceReason } from "@/lib/ai";

const expenseSchema = z.object({
  id: z.string().optional(),
  vendor: z.string(),
  amount: z.number(),
  category: z.string(),
  date: z.string(),
  grant_id: z.string().nullable().optional(),
  grant_name: z.string().optional(),
  restricted_categories: z.array(z.string()).optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = expenseSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid expense payload" }, { status: 400 });
  }

  const grantName = parsed.data.grant_name ?? "assigned grant";
  const restrictedCategories = parsed.data.restricted_categories ?? [];
  const complianceFlag = !restrictedCategories.some(
    (category) => category.toLowerCase() === parsed.data.category.toLowerCase(),
  );

  const complianceReason = complianceFlag
    ? "Expense aligns with the grant restrictions and passes compliance guardrails."
    : generateComplianceReason({
        category: parsed.data.category,
        grantName,
        restrictedCategories,
        amount: parsed.data.amount,
        vendor: parsed.data.vendor,
      });

  return NextResponse.json({
    expense_id: parsed.data.id ?? "generated-expense",
    grant_id: parsed.data.grant_id ?? null,
    compliance_flag: complianceFlag,
    compliance_reason: complianceReason,
  });
}
