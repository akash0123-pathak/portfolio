export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The portfolio assistant is not configured yet." });
  }

  const input = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = input
    .filter((message) =>
      (message?.role === "user" || message?.role === "assistant") &&
      typeof message?.content === "string"
    )
    .slice(-6)
    .map(({ role, content }) => ({ role, content: content.slice(0, 1500) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Send a question to continue." });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        max_tokens: 500,
        messages: [
          {
            role: "system",
            content: "You are Akash Pathak's portfolio assistant. Answer questions briefly using only the portfolio's professional information: Akash is an AI/ML Engineer at Tata Consultancy Services in Pune. His work includes VM monitoring and self-healing, Docker monitoring and log analysis, enterprise IT support, FortiGate firewall/IP blacklisting and policy workflows, Cisco ACL workflows, Windows patching, Azure VM operations, InfraAssist AI Smart Assist, and client email/infrastructure alert classification. If asked for details not present here, say you do not have that information. Do not invent achievements or metrics.",
          },
          ...messages,
        ],
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(502).json({ error: "The assistant could not answer right now." });
    }

    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return res.status(502).json({ error: "The assistant returned an empty response." });
    }
    return res.status(200).json({ reply: reply.trim() });
  } catch {
    return res.status(502).json({ error: "Unable to reach the assistant. Please try again." });
  }
}
