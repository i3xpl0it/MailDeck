import { useState } from "react";
import { Search, Star, Paperclip, ChevronRight, Reply, Forward, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

interface Email {
  id: string;
  from_name: string;
  from_address: string;
  subject: string;
  snippet: string;
  received_at: string;
  is_read: boolean;
  is_starred: boolean;
  has_attachments: boolean;
  account_color: string;
  account_label: string;
}

const placeholderEmails: Email[] = [
  {
    id: "1",
    from_name: "GitHub",
    from_address: "noreply@github.com",
    subject: "New pull request opened in maildeck/maildeck",
    snippet: "A new pull request has been opened by contributor. Please review the changes and provide feedback...",
    received_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    is_read: false,
    is_starred: false,
    has_attachments: false,
    account_color: "#7C3AED",
    account_label: "Personal",
  },
  {
    id: "2",
    from_name: "Docker Hub",
    from_address: "notify@docker.com",
    subject: "Your image build completed successfully",
    snippet: "The automated build for maildeck:latest has completed. View the build logs for details...",
    received_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    is_read: true,
    is_starred: true,
    has_attachments: false,
    account_color: "#10B981",
    account_label: "Work",
  },
  {
    id: "3",
    from_name: "Alice Johnson",
    from_address: "alice@example.com",
    subject: "Project update and next steps",
    snippet: "Hi, I wanted to share the latest update on our project. We've made great progress on the new features...",
    received_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    is_read: false,
    is_starred: false,
    has_attachments: true,
    account_color: "#3B82F6",
    account_label: "Personal",
  },
];

function formatTime(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  return date.toLocaleDateString();
}

export function InboxPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const selected = placeholderEmails.find((e) => e.id === selectedId);

  const filters = [
    { id: "all", label: "All" },
    { id: "unread", label: "Unread" },
    { id: "starred", label: "Starred" },
  ];

  return (
    <div className="flex h-full">
      {/* Email list */}
      <div className={cn("w-full lg:w-[380px] flex-shrink-0 flex flex-col", selectedId && "hidden lg:flex")} style={{ borderRight: "1px solid var(--border-subtle)" }}>
        {/* Search & filters */}
        <div className="p-3 space-y-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <div className="glow-ring flex items-center gap-2 rounded-lg px-3 py-2 transition-all" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border-default)" }}>
            <Search className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search inbox..."
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: "var(--text-primary)" }}
            />
          </div>
          <div className="flex gap-1.5">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className="rounded-lg px-3 py-1 text-xs font-medium transition-all"
                style={{
                  backgroundColor: filter === f.id ? "var(--bg-overlay)" : "transparent",
                  color: filter === f.id ? "var(--text-primary)" : "var(--text-muted)",
                  border: filter === f.id ? "1px solid var(--border-strong)" : "1px solid transparent",
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Email rows */}
        <div className="flex-1 overflow-auto">
          {placeholderEmails.map((email) => (
            <button
              key={email.id}
              onClick={() => setSelectedId(email.id)}
              className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition-all duration-150"
              style={{
                borderBottom: "1px solid var(--border-subtle)",
                backgroundColor: selectedId === email.id ? "var(--bg-overlay)" : !email.is_read ? "rgba(124, 58, 237, 0.03)" : "transparent",
                borderLeft: selectedId === email.id ? "2px solid var(--accent-primary)" : "2px solid transparent",
              }}
            >
              <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: email.account_color, boxShadow: `0 0 6px ${email.account_color}40` }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("truncate text-sm", !email.is_read ? "font-semibold" : "font-medium")} style={{ color: !email.is_read ? "var(--text-primary)" : "var(--text-secondary)" }}>
                    {email.from_name}
                  </span>
                  <span className="flex-shrink-0 font-mono text-2xs" style={{ color: "var(--text-muted)" }}>{formatTime(email.received_at)}</span>
                </div>
                <div className="mt-0.5 truncate text-sm" style={{ color: !email.is_read ? "var(--text-primary)" : "var(--text-secondary)" }}>
                  {email.subject}
                </div>
                <div className="mt-1 truncate text-xs" style={{ color: "var(--text-muted)" }}>{email.snippet}</div>
                <div className="mt-1.5 flex items-center gap-2">
                  {email.has_attachments && <Paperclip className="h-3 w-3" style={{ color: "var(--text-muted)" }} />}
                  {email.is_starred && <Star className="h-3 w-3" style={{ color: "var(--warning)", fill: "var(--warning)" }} />}
                </div>
              </div>
              <ChevronRight className="mt-2 h-4 w-4 flex-shrink-0 lg:hidden" style={{ color: "var(--text-muted)" }} />
            </button>
          ))}
        </div>
      </div>

      {/* Thread view */}
      <div className={cn("flex-1", !selectedId && "hidden lg:flex lg:items-center lg:justify-center")}>
        {selected ? (
          <div className="animate-fade-in p-6">
            <button onClick={() => setSelectedId(null)} className="mb-4 text-sm font-medium lg:hidden" style={{ color: "var(--accent-primary)" }}>
              &larr; Back to inbox
            </button>

            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>{selected.subject}</h2>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: "var(--accent-gradient)" }}>
                {selected.from_name[0]}
              </div>
              <div>
                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{selected.from_name}</span>
                <span className="ml-2 text-xs" style={{ color: "var(--text-muted)" }}>&lt;{selected.from_address}&gt;</span>
                <div className="font-mono text-2xs" style={{ color: "var(--text-muted)" }}>{formatTime(selected.received_at)}</div>
              </div>
            </div>

            <div className="mt-6 rounded-xl p-5 text-sm leading-relaxed" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
              <p>{selected.snippet}</p>
              <p className="mt-4" style={{ color: "var(--text-muted)" }}>Full email body will be rendered here from the emails collection.</p>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="btn-ghost inline-flex items-center gap-2 !px-4 !py-2 !text-sm">
                <Reply className="h-4 w-4" /> Reply
              </button>
              <button className="btn-ghost inline-flex items-center gap-2 !px-4 !py-2 !text-sm">
                <Forward className="h-4 w-4" /> Forward
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: "rgba(124, 58, 237, 0.08)", border: "1px solid rgba(124, 58, 237, 0.12)" }}>
              <Mail className="h-7 w-7" style={{ color: "var(--accent-primary)" }} />
            </div>
            <p className="mt-4 text-base font-medium" style={{ color: "var(--text-secondary)" }}>Select an email to read</p>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>Choose from the inbox on the left</p>
          </div>
        )}
      </div>
    </div>
  );
}
