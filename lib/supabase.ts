import { createClient, SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function logAgentStep(
  agent: string,
  step: string,
  payload: Record<string, unknown>,
  status: "started" | "success" | "failed" = "success",
) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return;
  }

  try {
    await supabase.from("agent_logs").insert({
      agent,
      step,
      status,
      payload,
      created_at: new Date().toISOString(),
    });
  } catch {
    // Silent no-op for local/demo environments without a configured database.
  }
}
