import { revalidatePath, revalidateTag } from "next/cache";

export const runtime = "nodejs";

// Strapi webhook target. Makes a published headline appear on the site straight away
// instead of waiting for the 5 minute refresh.
// Strapi > Settings > Webhooks > URL: https://YOUR-SITE/api/revalidate
//   Header: x-revalidate-secret = the value of REVALIDATE_SECRET   Events: Entry publish / unpublish / update / delete
export async function POST(req) {
  const secret = process.env.REVALIDATE_SECRET;
  const sent = req.headers.get("x-revalidate-secret") || new URL(req.url).searchParams.get("secret");
  if (!secret || sent !== secret) return Response.json({ ok: false }, { status: 401 });
  revalidateTag("news", "max");
  revalidatePath("/");
  return Response.json({ ok: true, at: new Date().toISOString() });
}
