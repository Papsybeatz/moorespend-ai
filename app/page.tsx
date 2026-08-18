import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";

const featureCards = [
  { title: "AI receipt ingestion", description: "Vision extraction plus structured normalization from uploaded receipts and invoices.", icon: FileText },
  { title: "Grant compliance", description: "Category-based validation that blocks restricted spend and explains the policy decision.", icon: ShieldCheck },
  { title: "Agentic insights", description: "Orchestrated workflows that surface burn-rate intelligence and audit-ready summaries.", icon: Sparkles },
];

const checklist = [
  "Vision + structuring agent workflow",
  "Grant-to-expense compliance engine",
  "Supabase-ready schema and demo data",
  "Audit dashboard with AI summaries",
  "Enterprise architecture patterns",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <nav className="flex items-center justify-between rounded-full border border-slate-800 bg-slate-900/60 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/15 text-sm font-bold text-cyan-300">M</div>
            <span className="font-semibold tracking-wide">MooreSpend AI</span>
          </div>
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
            Open dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>

        <section className="grid gap-10 pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              AI-native spend intelligence
            </span>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white lg:text-6xl">
              Make every dollar traceable, compliant, and donor-aware.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              MooreSpend AI turns expense ingestion, grant compliance, and burn-rate analysis into a single executive-grade operating layer for mission-driven organizations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                View demo dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#features" className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-100 transition hover:border-slate-500">
                See architecture
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30">
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Grant health</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-xs font-medium text-emerald-300">Healthy</span>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-sm text-slate-300">
                    <span>Community Health Access</span>
                    <span>82%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm text-slate-300">
                    <span>Education Equity Grant</span>
                    <span>54%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-full w-[54%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm text-slate-300">
                    <span>General Operating Fund</span>
                    <span>61%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-full w-[61%] rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-20">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">Enterprise patterns</p>
              <h2 className="mt-2 text-3xl font-semibold">Built for operational transparency</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featureCards.map(({ title, description, icon: Icon }) => (
              <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-100">{title}</h3>
                <p className="mt-3 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
          <h3 className="text-2xl font-semibold">What this MVP delivers</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {checklist.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-400" />
                <span className="text-sm text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
