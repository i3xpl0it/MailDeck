import { useState } from "react";
import { Send, Sparkles, Zap } from "lucide-react";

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
    <div className="mx-auto max-w-3xl p-6 animate-fade-in">
      <h1 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>Compose</h1>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="to" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>To</label>
          <input
            id="to"
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="input-luxe mt-1.5"
            placeholder="recipient@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Subject</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="input-luxe mt-1.5"
            placeholder="Email subject"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="body" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Body</label>
            <button
              onClick={handleAiWrite}
              disabled={aiLoading}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all disabled:opacity-50"
              style={{
                background: aiLoading ? "var(--bg-overlay)" : "rgba(124, 58, 237, 0.10)",
                border: "1px solid rgba(124, 58, 237, 0.20)",
                color: "var(--accent-primary)",
              }}
            >
              {aiLoading ? (
                <><Zap className="h-3 w-3 animate-pulse" /> Writing...</>
              ) : (
                <><Sparkles className="h-3 w-3" /> AI Write</>
              )}
            </button>
          </div>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={16}
            className="input-luxe mt-1.5 resize-none"
            placeholder="Write your email..."
          />
        </div>

        <div className="flex justify-end">
          <button className="btn-primary inline-flex items-center gap-2">
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
