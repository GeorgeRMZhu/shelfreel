import { NextResponse } from "next/server";
import { z } from "zod";
import { mockWaitlistSubmit } from "@/lib/mock/waitlist";
import { isMock } from "@/lib/feature-flags";
import { submitWaitlistLive } from "@/lib/live/waitlist";

const platformSchema = z.enum(["tiktok", "shopify", "meta", "youtube-shorts"]);

const bodySchema = z.object({
  email: z.string().email(),
  vertical: z.string().optional(),
  platforms: z.array(platformSchema),
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const waitlistBackend = isMock("waitlist") ? "mock" : "live";

  try {
    if (waitlistBackend === "mock") {
      const res = await mockWaitlistSubmit(parsed.data);
      return NextResponse.json(res, {
        headers: { "X-Shelfreel-Waitlist-Backend": "mock" },
      });
    }
    const res = await submitWaitlistLive(parsed.data);
    return NextResponse.json(res, {
      headers: { "X-Shelfreel-Waitlist-Backend": "live" },
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Server error";
    return NextResponse.json(
      { error: message },
      {
        status: 500,
        headers: { "X-Shelfreel-Waitlist-Backend": waitlistBackend },
      },
    );
  }
}
