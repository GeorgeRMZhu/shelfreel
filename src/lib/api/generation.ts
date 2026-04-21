import type { GenerationJob } from "../types";
import {
  mockGenerate,
  type GenerateOptions,
} from "../mock/generation";
import { isMock } from "../feature-flags";

/**
 * Facade over the generation pipeline. See docs/PRD.md §6.3.
 *
 * Live implementation will enqueue a job to Upstash QStash, which fans out
 * to Remotion Lambda per platform and writes status back to Supabase. The UI
 * will consume the job event stream via server-sent events or polling.
 */
export async function generateVideos(
  opts: GenerateOptions,
): Promise<GenerationJob> {
  if (isMock("render")) {
    return mockGenerate(opts);
  }
  return liveGenerate(opts);
}

async function liveGenerate(_opts: GenerateOptions): Promise<GenerationJob> {
  throw new Error(
    "Live generation pipeline is not wired yet. Keep FEATURE_MODE=mock for now.",
  );
}
