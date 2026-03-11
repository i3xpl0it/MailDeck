import { useState } from "react";
import { Search, Star, Paperclip, ChevronRight } from "lucide-react";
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
}

// Placeholder data — replaced by PocketBase queries in production
const placeholderEmails: Email[] = [
  {
    id: "1",
    from_name: "GitHub",
    from_address: "noreply@github.com",
    subject: "New pull request opened in maildeck/maildeck",
    snippet: "A new pull request has been opened by contributor. Please review the changes...",
    received_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    is_read: false,
    is_starred: false,
    has_attachments: false,
    account_color: "#6366F1",
  },
  {
    id: "2",
    from_name: "Docker Hub",
    from_address: "notify@docker.com",
    subject: "Your image build completed successfully",
    snippet: "The automated build for maildeck:latest has completed. View the build logs...",
    received_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    is_read: true,
    is_starred: true,
    has_attachments: false,
    account_color: "#10B981",
  },
  {
    id: "3",
    from_name: "Alice Johnson",
    from_address: "alice@example.com",
    subject: "Project update and next steps",
    snippet: "Hi, I wanted to share the latest update on our project. We've made great progress on...",
    received_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    is_read: false,
    is_starred: false,
    has_attachments: true,
    account_color: "#6366F1",
  },
];

function formatTime(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return date.toLocaleDateString();
}

export function InboxPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = placeholderEmails.find((e) => e.id === selectedId);

  return (
    <div className="flex h-full">
      {/* Email list */}
      <div className={cn("w-full border-r lg:w-96", selectedId && "hidden lg:block")}>
        <div className="border-b p-3">
          <div className="flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search inbox..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
        <div className="overflow-auto">
          {placeholderEmails.map((email) => (
            <button
              key={email.id}
              onClick={() => setSelectedId(email.id)}
              className={cn(
                "flex w-full items-start gap-3 border-b px-4 py-3 text-left transition-colors hover:bg-accent",
                selectedId === email.id && "bg-accent",
                !email.is_read && "bg-primary/5",
              )}
            >
              <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: email.account_color }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("truncate text-sm", !email.is_read && "font-semibold")}>
                    {email.from_name}
                  </span>
                  <span className="flex-shrink-0 text-xs text-muted-foreground">{formatTime(email.received_at)}</span>
                </div>
                <div className={cn("truncate text-sm", !email.is_read && "font-medium")}>{email.subject}</div>
                <div className="flex items-center gap-1">
                  <span className="truncate text-xs text-muted-foreground">{email.snippet}</span>
                  {email.has_attachments && <Paperclip className="h-3 w-3 flex-shrink-0 text-muted-foreground" />}
                  {email.is_starred && <Star className="h-3 w-3 flex-shrink-0 fill-yellow-400 text-yellow-400" />}
                </div>
              </div>
              <ChevronRight className="mt-2 h-4 w-4 flex-shrink-0 text-muted-foreground lg:hidden" />
            </button>
          ))}
        </div>
      </div>

      {/* Thread view */}
      <div className={cn("flex-1", !selectedId && "hidden lg:flex lg:items-center lg:justify-center")}>
        {selected ? (
          <div className="p-6">
            <button onClick={() => setSelectedId(null)} className="mb-4 text-sm text-primary hover:underline lg:hidden">
              Back to inbox
            </button>
            <h2 className="text-xl font-semibold">{selected.subject}</h2>
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{selected.from_name}</span>
              <span>&lt;{selected.from_address}&gt;</span>
              <span>{formatTime(selected.received_at)}</span>
            </div>
            <div className="mt-6 text-sm leading-relaxed text-foreground">
              <p>{selected.snippet}</p>
              <p className="mt-4 text-muted-foreground">
                Full email body will be rendered here from the emails collection.
              </p>
            </div>
            <div className="mt-6 flex gap-2">
              <button className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">Reply</button>
              <button className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">Forward</button>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            <p className="text-lg">Select an email to read</p>
          </div>
        )}
      </div>
    </div>
  );
}
