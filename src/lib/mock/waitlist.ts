import { sleep } from "../utils";

export interface WaitlistEntry {
  email: string;
  platforms: string[];
  /** Vertical / category (e.g. beauty, 3C) — maps to Supabase `vertical`. */
  vertical?: string;
  createdAt: string;
}

const memory: WaitlistEntry[] = [];

export async function mockWaitlistSubmit(
  entry: Omit<WaitlistEntry, "createdAt">,
): Promise<{ ok: true; position: number }> {
  await sleep(650);
  memory.push({ ...entry, createdAt: new Date().toISOString() });
  return { ok: true, position: 173 + memory.length };
}
