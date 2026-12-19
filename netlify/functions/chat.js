// Lets the app use Claude without exposing your API key in the page.
exports.handler = async (event) => {
  const key = process.env.ANTHROPIC_API_KEY;
  const json = (code, body) => ({ statusCode: code, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (event.httpMethod === "GET") return json(200, { ok: !!key });
  if (!key) return json(500, { error: "No key set" });
  try {
    const { prompt } = JSON.parse(event.body || "{}");
    if (!prompt || prompt.length > 60000) return json(400, { error: "Bad request" });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 1500, messages: [{ role: "user", content: prompt }] })
    });
    const d = await r.json();
    if (!r.ok) return json(502, { error: "Claude error" });
    return json(200, { text: (d.content || []).filter(c => c.type === "text").map(c => c.text).join("\n") });
  } catch (e) { return json(500, { error: "Failed" }); }
};
