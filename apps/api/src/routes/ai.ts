import { Router } from "express";

export const aiRoutes = Router();

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2";
const AI_PROVIDER = process.env.AI_PROVIDER || "ollama";

const SYSTEM_PROMPT = `You are an expert email writing assistant. Help users write clear, professional emails. Never include placeholders. Always respond with only the email text, no commentary.`;

function buildPrompt(prompt: string, tone: string | undefined, threadContext: string | undefined): string {
  let fullPrompt = prompt;
  if (tone) {
    fullPrompt += `\n\nTone: ${tone}`;
  }
  if (threadContext) {
    fullPrompt += `\n\nPrevious email thread for context:\n${threadContext}`;
  }
  return fullPrompt;
}

// AI Write endpoint — streams response
aiRoutes.post("/write", async (req, res) => {
  try {
    const { prompt, tone, threadContext } = req.body;

    if (!prompt) {
      res.status(400).json({ error: "Missing prompt" });
      return;
    }

    const fullPrompt = buildPrompt(prompt, tone, threadContext);

    if (AI_PROVIDER === "ollama") {
      await streamOllama(fullPrompt, res);
    } else {
      res.status(400).json({ error: `Unsupported AI provider: ${AI_PROVIDER}. Configure AI_PROVIDER in .env` });
    }
  } catch (err) {
    console.error("[ai] Write error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "AI writing failed" });
    }
  }
});

// Summarize email thread
aiRoutes.post("/summarize", async (req, res) => {
  try {
    const { threadContext } = req.body;

    if (!threadContext) {
      res.status(400).json({ error: "Missing threadContext" });
      return;
    }

    const prompt = `Summarize the following email thread in 2-3 concise bullet points:\n\n${threadContext}`;

    if (AI_PROVIDER === "ollama") {
      await streamOllama(prompt, res);
    } else {
      res.status(400).json({ error: `Unsupported AI provider: ${AI_PROVIDER}` });
    }
  } catch (err) {
    console.error("[ai] Summarize error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "AI summarization failed" });
    }
  }
});

async function streamOllama(prompt: string, res: import("express").Response) {
  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      system: SYSTEM_PROMPT,
      prompt,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama returned ${response.status}: ${await response.text()}`);
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Transfer-Encoding", "chunked");

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("No response body from Ollama");
  }

  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    // Ollama streams JSON lines — parse and extract response text
    for (const line of chunk.split("\n").filter(Boolean)) {
      try {
        const parsed = JSON.parse(line);
        if (parsed.response) {
          res.write(parsed.response);
        }
      } catch {
        // Skip malformed lines
      }
    }
  }

  res.end();
}
