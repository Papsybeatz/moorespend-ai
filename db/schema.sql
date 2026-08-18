create extension if not exists "pgcrypto";

create table if not exists grants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  total_amount numeric(12,2) not null,
  restricted_categories text[] not null default '{}',
  start_date date not null,
  end_date date not null
);

create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  vendor text not null,
  amount numeric(12,2) not null,
  category text not null,
  date date not null,
  grant_id uuid references grants(id) on delete set null,
  compliance_flag boolean not null default true,
  compliance_reason text,
  payment_method text,
  created_at timestamptz not null default now()
);

create table if not exists agent_logs (
  id uuid primary key default gen_random_uuid(),
  agent text not null,
  step text not null,
  status text not null default 'success',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists insight_summaries (
  id uuid primary key default gen_random_uuid(),
  grant_id uuid references grants(id) on delete cascade,
  summary text not null,
  risk_level text not null check (risk_level in ('low', 'medium', 'high')),
  burn_rate numeric(5,2) not null,
  updated_at timestamptz not null default now()
);

alter table grants enable row level security;
alter table expenses enable row level security;
alter table agent_logs enable row level security;
alter table insight_summaries enable row level security;

create policy "grants are viewable by anyone" on grants for select using (true);
create policy "expenses are viewable by anyone" on expenses for select using (true);
create policy "agent logs are viewable by anyone" on agent_logs for select using (true);
create policy "insight summaries are viewable by anyone" on insight_summaries for select using (true);

create policy "grants are insertable by authenticated users" on grants for insert with check (true);
create policy "expenses are insertable by authenticated users" on expenses for insert with check (true);
create policy "agent logs are insertable by authenticated users" on agent_logs for insert with check (true);
create policy "insight summaries are insertable by authenticated users" on insight_summaries for insert with check (true);
