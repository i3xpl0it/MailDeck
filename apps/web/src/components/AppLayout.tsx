import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Inbox,
  Send,
  FileEdit,
  BarChart3,
  Settings,
  Menu,
  Search,
  PenSquare,
  LogOut,
  Mail,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/app/inbox", icon: Inbox, label: "Inbox" },
  { to: "/app/sent", icon: Send, label: "Sent" },
  { to: "/app/drafts", icon: FileEdit, label: "Drafts" },
  { to: "/app/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/app/settings", icon: Settings, label: "Settings" },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "var(--bg-base)" }}>
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-60 transform transition-transform duration-200 ease-out lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{ backgroundColor: "var(--bg-surface)", borderRight: "1px solid var(--border-subtle)" }}
      >
        <div className="flex h-14 items-center justify-between px-4" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: "var(--accent-gradient)" }}>
              <Mail className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>MailDeck</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden" style={{ color: "var(--text-muted)" }}>
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-0.5 p-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "shadow-inner-shine"
                    : "",
                )
              }
              style={({ isActive }) => ({
                color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                backgroundColor: isActive ? "var(--bg-overlay)" : "transparent",
                borderLeft: isActive ? "2px solid var(--accent-primary)" : "2px solid transparent",
              })}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--danger)"; e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.backgroundColor = "transparent"; }}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.60)", backdropFilter: "blur(4px)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 items-center gap-4 px-4" style={{ borderBottom: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden" style={{ color: "var(--text-secondary)" }}>
            <Menu className="h-5 w-5" />
          </button>

          {/* Search */}
          <div className="glow-ring flex flex-1 items-center gap-2 rounded-lg px-3 py-1.5 transition-all" style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border-default)" }}>
            <Search className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search emails..."
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: "var(--text-primary)" }}
            />
            <kbd className="hidden rounded px-1.5 py-0.5 font-mono text-2xs sm:inline-block" style={{ color: "var(--text-muted)", backgroundColor: "var(--bg-overlay)", border: "1px solid var(--border-default)" }}>/</kbd>
          </div>

          {/* Compose */}
          <button
            onClick={() => navigate("/app/compose")}
            className="btn-primary flex items-center gap-2 !px-4 !py-2"
          >
            <PenSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Compose</span>
          </button>

          {/* Avatar */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: "var(--accent-gradient)" }}>
            {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto" style={{ backgroundColor: "var(--bg-base)" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
