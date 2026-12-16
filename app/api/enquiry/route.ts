export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (
    !data ||
    !["name", "email", "brief"].every(
      (k, i) =>
        typeof data[k] === "string" &&
        data[k].trim() &&
        data[k].length <= [100, 200, 1200][i],
    ) ||
    !/^\S+@\S+$/.test(data.email)
  )
    return new Response(null, { status: 400 });
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return new Response(null, { status: 501 });
  const { name, email, brief } = data;
  const result = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, brief }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return new Response(null, { status: result?.ok ? 204 : 502 });
}
