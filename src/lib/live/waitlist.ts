import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { WaitlistEntry } from "../mock/waitlist";
import { sendWaitlistEmails } from "./waitlist-email";

async function positionFor(
  supabase: SupabaseClient,
  createdAt: string,
): Promise<number> {
  const { count, error } = await supabase
    .from("waitlist")
    .select("*", { count: "exact", head: true })
    .lte("created_at", createdAt);

  if (error) {
    throw new Error(error.message);
  }
  return 173 + (count ?? 0);
}

export async function submitWaitlistLive(
  entry: Omit<WaitlistEntry, "createdAt">,
): Promise<{ ok: true; position: number }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url?.trim() || !key?.trim()) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    );
  }

  const supabase = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const row = {
    email: entry.email.trim().toLowerCase(),
    platforms: entry.platforms,
    vertical: entry.vertical?.trim() || null,
  };

  const { data: inserted, error } = await supabase
    .from("waitlist")
    .insert(row)
    .select("created_at")
    .single();

  let createdAtForPosition: string;

  if (error?.code === "23505") {
    const { data: existing, error: lookupError } = await supabase
      .from("waitlist")
      .select("created_at")
      .eq("email", row.email)
      .single();

    if (lookupError || !existing) {
      throw new Error("Could not complete waitlist signup.");
    }
    createdAtForPosition = existing.created_at;
  } else {
    if (error) {
      throw new Error(error.message);
    }
    if (!inserted) {
      throw new Error("Waitlist insert returned no row.");
    }
    createdAtForPosition = inserted.created_at;
  }

  const position = await positionFor(supabase, createdAtForPosition);

  try {
    await sendWaitlistEmails({
      signerEmail: row.email,
      position,
      vertical: row.vertical,
      platforms: row.platforms,
    });
  } catch (e) {
    console.error("[waitlist] Resend failed (signup still saved):", e);
  }

  return {
    ok: true,
    position,
  };
}
