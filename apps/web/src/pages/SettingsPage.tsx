import { useState } from "react";
import { Plus, Trash2, CheckCircle2, XCircle, Cpu } from "lucide-react";

interface Account {
  id: string;
  provider: string;
  email_address: string;
  display_name: string;
  color_tag: string;
  is_active: boolean;
}

const placeholderAccounts: Account[] = [
  { id: "1", provider: "gmail", email_address: "user@gmail.com", display_name: "Personal Gmail", color_tag: "#7C3AED", is_active: true },
  { id: "2", provider: "outlook", email_address: "user@outlook.com", display_name: "Work Outlook", color_tag: "#10B981", is_active: true },
];

export function SettingsPage() {
  const [accounts] = useState<Account[]>(placeholderAccounts);

  return (
    <div className="mx-auto max-w-3xl p-6 animate-fade-in">
      <h1 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>Settings</h1>

      {/* Connected Accounts */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>Connected Accounts</h2>
          <button className="btn-primary inline-flex items-center gap-2 !px-4 !py-2 !text-sm">
            <Plus className="h-4 w-4" />
            Add Account
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {accounts.map((account) => (
            <div key={account.id} className="card-luxe flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: account.color_tag, boxShadow: `0 0 8px ${account.color_tag}40` }} />
                <div>
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{account.display_name}</div>
                  <div className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>{account.email_address}</div>
                </div>
                <span className="badge-luxe capitalize">{account.provider}</span>
              </div>
              <div className="flex items-center gap-3">
                {account.is_active ? (
                  <CheckCircle2 className="h-4 w-4" style={{ color: "var(--success)" }} />
                ) : (
                  <XCircle className="h-4 w-4" style={{ color: "var(--danger)" }} />
                )}
                <button
                  className="rounded-lg p-2 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--danger)"; e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.backgroundColor = "transparent"; }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Writer */}
      <section className="mt-10">
        <h2 className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>AI Writer</h2>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          AI writing is powered by Ollama running locally. No API keys or external services required.
        </p>
        <div className="card-luxe mt-4 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: "rgba(16, 185, 129, 0.10)", border: "1px solid rgba(16, 185, 129, 0.15)" }}>
                <Cpu className="h-4 w-4" style={{ color: "var(--success)" }} />
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Ollama — llama3.2</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Running locally on CPU</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-2xs font-medium" style={{ background: "rgba(16, 185, 129, 0.10)", color: "var(--success)", border: "1px solid rgba(16, 185, 129, 0.20)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--success)" }} />
              Local
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
