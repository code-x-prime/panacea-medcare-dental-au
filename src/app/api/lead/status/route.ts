import { timingSafeEqual, createHash } from "node:crypto";
import { z } from "zod";
import { fileStore, followUpStatuses } from "@/lib/leadStore";

export const runtime = "nodejs";

const hash = (s: string) => createHash("sha256").update(s).digest();
const body = z.object({ id: z.uuid(), status: z.enum(followUpStatuses) });

/** Back-office only: POST {id, status} with "Authorization: Bearer LEAD_ADMIN_TOKEN". No client tracking. */
export async function POST(request: Request) {
  const token = process.env.LEAD_ADMIN_TOKEN;
  if (!token || !timingSafeEqual(hash(request.headers.get("authorization") || ""), hash(`Bearer ${token}`)))
    return Response.json({ ok: false }, { status: 401 });
  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const found = await fileStore.setStatus(parsed.data.id, parsed.data.status);
  return Response.json({ ok: found }, { status: found ? 200 : 404 });
}
