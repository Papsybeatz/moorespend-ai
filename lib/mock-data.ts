export type Grant = {
  id: string;
  name: string;
  total_amount: number;
  restricted_categories: string[];
  start_date: string;
  end_date: string;
};

export type Expense = {
  id: string;
  vendor: string;
  amount: number;
  category: string;
  date: string;
  grant_id: string | null;
  compliance_flag: boolean;
  compliance_reason: string;
  payment_method?: string;
  status?: string;
};

export type InsightSummary = {
  id: string;
  grant_id: string;
  summary: string;
  risk_level: "low" | "medium" | "high";
  burn_rate: number;
  updated_at: string;
};

export const demoGrants: Grant[] = [
  {
    id: "grant-1",
    name: "Community Health Access",
    total_amount: 120000,
    restricted_categories: ["travel", "events", "marketing", "consulting"],
    start_date: "2026-01-01",
    end_date: "2026-12-31",
  },
  {
    id: "grant-2",
    name: "Education Equity Grant",
    total_amount: 95000,
    restricted_categories: ["software", "equipment"],
    start_date: "2026-02-01",
    end_date: "2026-11-30",
  },
  {
    id: "grant-3",
    name: "General Operating Fund",
    total_amount: 180000,
    restricted_categories: [],
    start_date: "2026-01-15",
    end_date: "2026-12-15",
  },
];

export const demoExpenses: Expense[] = [
  {
    id: "exp-101",
    vendor: "Delta Air Lines",
    amount: 860.32,
    category: "travel",
    date: "2026-05-02",
    grant_id: "grant-1",
    compliance_flag: false,
    compliance_reason: "Travel is a restricted category for Community Health Access.",
    payment_method: "Corporate Card",
    status: "needs-review",
  },
  {
    id: "exp-102",
    vendor: "Google Workspace",
    amount: 124.5,
    category: "software",
    date: "2026-05-04",
    grant_id: "grant-2",
    compliance_flag: true,
    compliance_reason: "Software is not restricted under Education Equity Grant.",
    payment_method: "ACH",
    status: "approved",
  },
  {
    id: "exp-103",
    vendor: "City Hall Catering",
    amount: 980.0,
    category: "events",
    date: "2026-05-08",
    grant_id: "grant-1",
    compliance_flag: false,
    compliance_reason: "Event expenses are restricted and require grant pre-approval.",
    payment_method: "Wire",
    status: "flagged",
  },
  {
    id: "exp-104",
    vendor: "Staples",
    amount: 440.0,
    category: "office supplies",
    date: "2026-05-11",
    grant_id: "grant-3",
    compliance_flag: true,
    compliance_reason: "General operating budget allows office supplies.",
    payment_method: "Corporate Card",
    status: "approved",
  },
  {
    id: "exp-105",
    vendor: "OpenAI",
    amount: 396.75,
    category: "software",
    date: "2026-05-14",
    grant_id: "grant-3",
    compliance_flag: true,
    compliance_reason: "General operating funds support technology subscriptions.",
    payment_method: "ACH",
    status: "approved",
  },
  {
    id: "exp-106",
    vendor: "Local Radio Network",
    amount: 1520.0,
    category: "marketing",
    date: "2026-05-18",
    grant_id: "grant-1",
    compliance_flag: false,
    compliance_reason: "Marketing spend is explicitly blocked under this grant.",
    payment_method: "Corporate Card",
    status: "flagged",
  },
  {
    id: "exp-107",
    vendor: "Lumen",
    amount: 280.0,
    category: "utilities",
    date: "2026-05-20",
    grant_id: "grant-3",
    compliance_flag: true,
    compliance_reason: "Utilities are allowable under general operations.",
    payment_method: "ACH",
    status: "approved",
  },
  {
    id: "exp-108",
    vendor: "Vera Labs",
    amount: 740.0,
    category: "equipment",
    date: "2026-05-22",
    grant_id: "grant-2",
    compliance_flag: false,
    compliance_reason: "Equipment purchases are restricted under this grant.",
    payment_method: "Invoice",
    status: "requires-approval",
  },
  {
    id: "exp-109",
    vendor: "CivicWorks Consulting",
    amount: 2100.0,
    category: "consulting",
    date: "2026-05-24",
    grant_id: "grant-1",
    compliance_flag: false,
    compliance_reason: "Consulting is restricted and must be tied to approved deliverables.",
    payment_method: "Wire",
    status: "flagged",
  },
  {
    id: "exp-110",
    vendor: "Fresh Bites Catering",
    amount: 1345.6,
    category: "meals",
    date: "2026-05-27",
    grant_id: null,
    compliance_flag: true,
    compliance_reason: "No active grant restriction applies to this unsponsored expense.",
    payment_method: "Corporate Card",
    status: "approved",
  },
];

export const demoInsights: InsightSummary[] = [
  {
    id: "insight-1",
    grant_id: "grant-1",
    summary: "Grant 1 is trending 18% above plan due to event and consulting costs. Compliance risk remains elevated until discretionary spend is curtailed.",
    risk_level: "high",
    burn_rate: 0.82,
    updated_at: "2026-05-28T10:00:00.000Z",
  },
  {
    id: "insight-2",
    grant_id: "grant-2",
    summary: "Grant 2 remains within budget with a healthy utilization profile. Software spend is compliant and no major anomalies detected.",
    risk_level: "low",
    burn_rate: 0.54,
    updated_at: "2026-05-28T10:30:00.000Z",
  },
  {
    id: "insight-3",
    grant_id: "grant-3",
    summary: "Operating fund is pacing well, but monitor marketing carryover requests that may cross into restricted program allocations.",
    risk_level: "medium",
    burn_rate: 0.61,
    updated_at: "2026-05-28T11:00:00.000Z",
  },
];
