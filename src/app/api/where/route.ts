import { headers } from "next/headers";

// Where the visitor is, roughly: Vercel's own IP geolocation headers, read on
// our server and never sent anywhere else. Locally there are none, so the
// guest book falls back to "the internet".
export const dynamic = "force-dynamic";

export async function GET() {
  const h = await headers();
  const dec = (v: string | null) => (v ? decodeURIComponent(v) : null);
  return Response.json(
    { city: dec(h.get("x-vercel-ip-city")), region: h.get("x-vercel-ip-country-region"), country: h.get("x-vercel-ip-country") },
    { headers: { "Cache-Control": "no-store" } },
  );
}
