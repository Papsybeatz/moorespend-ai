"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { demoExpenses, demoGrants, demoInsights } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";

const chartData = demoGrants.map((grant) => {
  const totalSpent = demoExpenses
    .filter((expense) => expense.grant_id === grant.id)
    .reduce((sum, expense) => sum + expense.amount, 0);

  return {
    name: grant.name.split(" ")[0],
    budget: grant.total_amount,
    spent: totalSpent,
    utilization: Number(((totalSpent / grant.total_amount) * 100).toFixed(1)),
  };
});

const flagCount = demoExpenses.filter((expense) => !expense.compliance_flag).length;
const totalSpend = demoExpenses.reduce((sum, expense) => sum + expense.amount, 0);

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-7xl space-y-8 p-8">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">MooreSpend AI</p>
            <h1 className="mt-2 text-3xl font-semibold">Grant intelligence dashboard</h1>
          </div>
          <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
            Live agent mode
          </Badge>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total spend" value={`$${totalSpend.toLocaleString()}`} delta="+12.4% vs plan" icon={<ArrowUpRight className="h-4 w-4" />} />
          <StatCard title="Compliance flags" value={String(flagCount)} delta="Needs review" icon={<ShieldAlert className="h-4 w-4" />} tone="warning" />
          <StatCard title="Active grants" value={String(demoGrants.length)} delta="3 portfolios" icon={<CheckCircle2 className="h-4 w-4" />} tone="success" />
          <StatCard title="Budget burn" value="61%" delta="Across grants" icon={<AlertCircle className="h-4 w-4" />} tone="info" />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <Card className="border-slate-800 bg-slate-900/70">
            <CardHeader>
              <CardTitle>Spend vs grant budgets</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }}
                  />
                  <Bar dataKey="budget" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="spent" fill="#34d399" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/70">
            <CardHeader>
              <CardTitle>AI compliance summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {demoInsights.map((insight) => (
                <div key={insight.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-100">{demoGrants.find((grant) => grant.id === insight.grant_id)?.name}</p>
                    <Badge className={insight.risk_level === "high" ? "bg-red-500/15 text-red-300" : insight.risk_level === "medium" ? "bg-amber-500/15 text-amber-300" : "bg-emerald-500/15 text-emerald-300"}>
                      {insight.risk_level}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{insight.summary}</p>
                  <div className="mt-4">
                    <div className="mb-2 flex justify-between text-xs text-slate-400">
                      <span>Burn rate</span>
                      <span>{insight.burn_rate * 100}%</span>
                    </div>
                    <Progress value={insight.burn_rate * 100} className="h-2" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
          <Card className="border-slate-800 bg-slate-900/70">
            <CardHeader>
              <CardTitle>Expense timeline</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demoExpenses.map((expense, index) => ({ name: `E${index + 1}`, cost: expense.amount }))}>
                  <defs>
                    <linearGradient id="fillCost" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155" }} />
                  <Area type="monotone" dataKey="cost" stroke="#38bdf8" fill="url(#fillCost)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/70">
            <CardHeader>
              <CardTitle>Recent expenses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {demoExpenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div>
                    <p className="font-medium text-slate-100">{expense.vendor}</p>
                    <p className="text-xs text-slate-400">{expense.category} • {expense.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-slate-100">${expense.amount.toFixed(2)}</p>
                    <Badge className={expense.compliance_flag ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300"}>
                      {expense.compliance_flag ? "Compliant" : "Flagged"}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  delta,
  icon,
  tone = "default",
}: {
  title: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
  tone?: "default" | "warning" | "success" | "info";
}) {
  const colors = {
    default: "border-slate-800 bg-slate-900/70 text-slate-100",
    warning: "border-amber-500/30 bg-amber-500/10 text-amber-100",
    success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-100",
    info: "border-cyan-500/30 bg-cyan-500/10 text-cyan-100",
  };

  return (
    <div className={`rounded-2xl border p-4 ${colors[tone]}`}>
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>{title}</span>
        <span className="rounded-full bg-slate-950/60 p-2">{icon}</span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-2">
        <p className="text-2xl font-semibold">{value}</p>
        <span className="text-xs text-slate-400">{delta}</span>
      </div>
    </div>
  );
}
