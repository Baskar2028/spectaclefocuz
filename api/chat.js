const topics = [
  "services",
  "style",
  "package",
  "availability",
  "event",
  "film",
  "contact",
  "delivery",
  "travel",
  "greeting",
  "other",
];
export default async function chat(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const question = req.body?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 500)
    return res.status(400).end();
  if (!process.env.GROQ_API_KEY) return res.status(200).json({ topic: null });
  const model = process.env.GROQ_MODEL || "qwen/qwen3.8-27b";
  try {
    const result = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.GROQ_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          temperature: 0,
          ...(model.startsWith("qwen/") ? { reasoning_effort: "none" } : {}),
          messages: [
            {
              role: "system",
              content:
                "Classify a photography studio enquiry. Examples: How much is wedding photography? package. Are you free next Friday? availability. Can you make a video? film. Reply with just one label from " +
                topics.join(", ") +
                ". Use package for pricing, availability for dates or reservations, services for specific session types. Use film only if the question mentions video, movie or film.",
            },
            { role: "user", content: question },
          ],
          max_completion_tokens: 16,
        }),
        signal: AbortSignal.timeout(850),
      },
    );
    if (result.ok) {
      const topic = (await result.json()).choices[0].message.content
        .trim()
        .toLowerCase()
        .replace(/[.!]$/, "");
      if (topics.includes(topic)) return res.status(200).json({ topic });
    }
  } catch {}
  return res.status(503).end();
}
