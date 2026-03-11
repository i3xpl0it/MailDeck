import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

export function ComposePage() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const handleAiWrite = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Write a professional email reply. Subject: ${subject}. Context: ${body}`,
          tone: "professional",
        }),
      });
      const reader = res.body?.getReader();
      if (!reader) return;
      const decoder = new TextDecoder();
      let result = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        result += decoder.decode(value, { stream: true });
        setBody(result);
      }
    } catch {
      // AI service unavailable
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-xl font-semibold">Compose</h1>
      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="to" className="text-sm font-medium">To</label>
          <input
            id="to"
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            placeholder="recipient@example.com"
          />
        </div>
        <div>
          <label htmlFor="subject" className="text-sm font-medium">Subject</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            placeholder="Email subject"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="body" className="text-sm font-medium">Body</label>
            <button
              onClick={handleAiWrite}
              disabled={aiLoading}
              className="flex items-center gap-1 rounded-lg border px-3 py-1 text-xs font-medium transition-colors hover:bg-accent disabled:opacity-50"
            >
              <Sparkles className="h-3 w-3" />
              {aiLoading ? "Writing..." : "AI Write"}
            </button>
          </div>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={14}
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            placeholder="Write your email..."
          />
        </div>
        <div className="flex justify-end">
          <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
