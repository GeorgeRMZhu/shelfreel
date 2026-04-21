import type { WaitlistEntry } from "../mock/waitlist";
import { mockWaitlistSubmit } from "../mock/waitlist";
import { isMock } from "../feature-flags";

/**
 * Facade over the waitlist feature. Swaps between mock and live at runtime.
 *
 * When going live, replace the body of `liveWaitlistSubmit` with a Supabase
 * insert + Resend confirmation email.
 */
export async function submitWaitlist(
  entry: Omit<WaitlistEntry, "createdAt">,
): Promise<{ ok: true; position: number }> {
  if (isMock("waitlist")) {
    return mockWaitlistSubmit(entry);
  }
  return liveWaitlistSubmit(entry);
}

async function liveWaitlistSubmit(
  _entry: Omit<WaitlistEntry, "createdAt">,
): Promise<{ ok: true; position: number }> {
  throw new Error(
    "Live waitlist is not wired yet. Set FEATURE_MODE=mock or wire Supabase + Resend in src/lib/api/waitlist.ts.",
  );
}
