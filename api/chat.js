export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { messages } = req.body;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-5-5",
      max_tokens: 1000,
      system: "Sen HyperAI san. O'zbek tilida qisqa va aniq javob ber.",
      messages: messages.slice(-20),
    }),
  });
  const data = await r.json();
  const reply = data.content?.map(c => c.text || "").join("") || "Javob olinmadi.";
  res.status(r.ok ? 200 : 502).json({ reply });
                                  }
