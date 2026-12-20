// functions/claude.js — Cloudflare Pages Function: POST /claude → Anthropic Messages API.
// Set ANTHROPIC_API_KEY (secret) in Pages → Settings → Variables and Secrets.
// Optional: CLAUDE_MODEL (default claude-opus-5-5), CLAUDE_EFFORT (default "low").

const MAX_BODY = 8 * 1024 * 1024; // menu photos are the largest payloads

export async function onRequestPost({ request, env }) {
  const key = env.ANTHROPIC_API_KEY;
  if (!key) return json(500, { error: "Server is missing ANTHROPIC_API_KEY. Add it in Cloudflare Pages → Settings → Variables and Secrets, then redeploy." });
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return json(413, { error: "Image too large." });

  let payload;
  try { payload = await request.json(); } catch { return json(400, { error: "Invalid JSON body." }); }
  const messages = payload.messages;
  if (!Array.isArray(messages) || !messages.length) return json(400, { error: "Request must include a non-empty messages[] array." });

  const body = {
    model: env.CLAUDE_MODEL || "claude-opus-5-5",
    max_tokens: 16000,
    // Label and menu reads are perception + lookup, not deep reasoning: low effort keeps them fast.
    output_config: { effort: env.CLAUDE_EFFORT || "low" },
    // If a safety classifier declines, let the API retry on a suitable fallback model.
    fallbacks: "default",
    messages,
  };

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "server-side-fallback-2026-07-01",
      },
      body: JSON.stringify(body),
    });
    const data = await r.json();
    if (!r.ok) return json(r.status, { error: data?.error?.message || "Anthropic API error." });
    if (data.stop_reason === "refusal") return json(422, { error: "That image couldn't be processed. Try another photo." });
    const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
    return json(200, { text });
  } catch (e) {
    return json(502, { error: "Failed to reach Anthropic: " + (e?.message ?? String(e)) });
  }
}

function json(status, obj) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
}
