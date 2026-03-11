import { useState } from "react";
import { Plus, Trash2, CheckCircle2, XCircle } from "lucide-react";

interface Account {
  id: string;
  provider: string;
  email_address: string;
  display_name: string;
  color_tag: string;
  is_active: boolean;
}

// Placeholder data — replaced by PocketBase queries in production
const placeholderAccounts: Account[] = [
  { id: "1", provider: "gmail", email_address: "user@gmail.com", display_name: "Personal Gmail", color_tag: "#6366F1", is_active: true },
  { id: "2", provider: "outlook", email_address: "user@outlook.com", display_name: "Work Outlook", color_tag: "#10B981", is_active: true },
];

export function SettingsPage() {
  const [accounts] = useState<Account[]>(placeholderAccounts);

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="text-xl font-semibold">Settings</h1>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Connected Accounts</h2>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Add Account
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {accounts.map((account) => (
            <div key={account.id} className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: account.color_tag }} />
                <div>
                  <div className="text-sm font-medium">{account.display_name}</div>
                  <div className="text-xs text-muted-foreground">{account.email_address}</div>
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize">{account.provider}</span>
              </div>
              <div className="flex items-center gap-2">
                {account.is_active ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-500" />
                )}
                <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium">AI Writer</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          AI writing is powered by Ollama running locally. No API keys or external services required.
        </p>
        <div className="mt-4 rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Model</div>
              <div className="text-xs text-muted-foreground">llama3.2 (default)</div>
            </div>
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Local</span>
          </div>
        </div>
      </section>
    </div>
  );
}
