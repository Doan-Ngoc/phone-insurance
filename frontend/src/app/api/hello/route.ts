export const runtime = "nodejs";         // keep this on Node runtime
export const dynamic = "force-dynamic";  // avoid caching during dev

export async function GET() {
  try {
    console.log('Fetching from backend:', process.env.BACKEND_URL);
    const res = await fetch(`${process.env.BACKEND_URL}/hello`, { cache: "no-store" });
    if (!res.ok) {
      return Response.json({ error: "Upstream error" }, { status: 502 });
    }
    const data = await res.json();
    return Response.json(data, { status: 200 });
  } catch (err) {
    return Response.json({ error: "Proxy failed", detail: String(err) }, { status: 500 });
  }
}

  
