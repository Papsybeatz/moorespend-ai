import { z } from "zod";

export const GrantSchema = z.object({
  id: z.string(),
  name: z.string(),
  total_amount: z.number(),
  restricted_categories: z.array(z.string()),
  start_date: z.string(),
  end_date: z.string(),
});

export const VisionExtractionSchema = z.object({
  vendor: z.string(),
  date: z.string(),
  amount: z.number(),
  category: z.string(),
  payment_method: z.string(),
  line_items: z.array(
    z.object({
      description: z.string(),
      quantity: z.number().optional(),
      amount: z.number(),
    }),
  ),
  confidence: z.number().min(0).max(1),
});

export const StructuredExpenseSchema = z.object({
  id: z.string().optional(),
  vendor: z.string(),
  amount: z.number(),
  category: z.string(),
  date: z.string(),
  grant_id: z.string().nullable().optional(),
  payment_method: z.string().optional(),
  line_items: z.array(
    z.object({
      description: z.string(),
      quantity: z.number().optional(),
      amount: z.number(),
    }),
  ),
  anomalies: z.array(z.string()),
  missing_fields: z.array(z.string()),
});

export const ComplianceResultSchema = z.object({
  expense_id: z.string().optional(),
  grant_id: z.string().nullable().optional(),
  compliance_flag: z.boolean(),
  compliance_reason: z.string(),
});

export const InsightSummarySchema = z.object({
  grant_id: z.string(),
  summary: z.string(),
  risk_level: z.enum(["low", "medium", "high"]),
  burn_rate: z.number(),
});

export const AgentLogSchema = z.object({
  agent: z.string(),
  step: z.string(),
  status: z.enum(["started", "success", "failed"]),
  payload: z.record(z.string(), z.unknown()),
  created_at: z.string(),
});
