import { Link } from "react-router-dom";
import {
  Inbox,
  MessageSquare,
  Shield,
  PenTool,
  Mail,
  Filter,
  ChevronDown,
  Server,
  Brain,
  Lock,
  ArrowRight,
  Github,
} from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Inbox, title: "Unified Inbox", desc: "All your email accounts in one clean interface. Gmail, Outlook, Yahoo, and any IMAP server." },
  { icon: MessageSquare, title: "Smart Replies", desc: "AI-suggested replies that match your tone. Powered locally by Ollama — no data leaves your server." },
  { icon: Shield, title: "Secure & Private", desc: "Self-hosted. Zero telemetry. Your emails never touch third-party servers." },
  { icon: PenTool, title: "AI Writer", desc: "Generate, rewrite, and translate emails with local AI. No API keys required." },
  { icon: Mail, title: "Send & Schedule", desc: "Compose rich emails, schedule sends, and manage drafts across all accounts." },
  { icon: Filter, title: "Filters & Search", desc: "Full-text search, account filters, labels, and smart sorting across all providers." },
];

const steps = [
  { icon: Server, num: "01", title: "Deploy", desc: "One command: docker compose up. Works on any server, VPS, or home lab." },
  { icon: Lock, num: "02", title: "Connect", desc: "Add your Gmail, Outlook, or IMAP accounts via OAuth or app passwords." },
  { icon: Brain, num: "03", title: "Manage", desc: "Read, compose, and reply to all emails from one dashboard with local AI assistance." },
];

const faqs = [
  { q: "Is MailDeck really free?", a: "Yes, 100%. MailDeck is MIT-licensed open source software. No paid tiers, no feature gates, no subscriptions." },
  { q: "Where is my data stored?", a: "All data stays on your server. MailDeck uses PocketBase (embedded SQLite) for storage. Nothing is sent to external servers." },
  { q: "Do I need an OpenAI API key?", a: "No. AI features run locally via Ollama with Llama 3.2. You can optionally configure OpenAI or Anthropic, but it's not required." },
  { q: "What email providers are supported?", a: "Gmail (OAuth2), Outlook/Hotmail (OAuth2), Yahoo (IMAP), and any standard IMAP/SMTP server." },
  { q: "Can I use this for my family/team?", a: "Yes. Set ALLOW_REGISTRATION=true for multi-user mode, or keep it false for personal use. Each user manages their own accounts." },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-base)" }}>
      {/* Nav */}
      <nav className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--accent-gradient)" }}>
              <Mail className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>MailDeck</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hidden text-sm font-medium transition-colors hover:text-white sm:block" style={{ color: "var(--text-secondary)" }}>Features</a>
            <a href="#how-it-works" className="hidden text-sm font-medium transition-colors hover:text-white sm:block" style={{ color: "var(--text-secondary)" }}>How It Works</a>
            <a href="#faq" className="hidden text-sm font-medium transition-colors hover:text-white sm:block" style={{ color: "var(--text-secondary)" }}>FAQ</a>
            <Link to="/login" className="text-sm font-medium transition-colors" style={{ color: "var(--accent-primary)" }}>Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background glow effects */}
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2" style={{ width: "800px", height: "600px", background: "radial-gradient(ellipse at center, rgba(124, 58, 237, 0.08) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute right-0 top-20" style={{ width: "400px", height: "400px", background: "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)" }} />

        <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-24 text-center sm:pt-32">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium" style={{ background: "rgba(124, 58, 237, 0.10)", border: "1px solid rgba(124, 58, 237, 0.20)", color: "var(--accent-primary)" }}>
            <Github className="h-3 w-3" />
            Open Source & MIT Licensed
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" style={{ color: "var(--text-primary)" }}>
            One inbox. All accounts.{" "}
            <span className="text-gradient">Yours forever.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Self-hosted unified email dashboard with local AI writing. Connect Gmail, Outlook, and IMAP accounts. Zero cost. Zero tracking. Complete privacy.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="btn-primary inline-flex items-center gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#features" className="btn-ghost inline-flex items-center gap-2">
              Learn More
            </a>
          </div>

          {/* Terminal preview */}
          <div className="mx-auto mt-16 max-w-lg animate-slide-up rounded-xl p-px" style={{ background: "linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(59, 130, 246, 0.2))" }}>
            <div className="rounded-xl p-4" style={{ background: "var(--bg-surface)" }}>
              <div className="mb-3 flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#EF4444" }} />
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#F59E0B" }} />
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#10B981" }} />
                <span className="ml-2 text-2xs font-mono" style={{ color: "var(--text-muted)" }}>terminal</span>
              </div>
              <div className="space-y-1 text-left font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
                <p><span style={{ color: "var(--success)" }}>$</span> git clone https://github.com/your-username/maildeck</p>
                <p><span style={{ color: "var(--success)" }}>$</span> cd maildeck && cp .env.example .env</p>
                <p><span style={{ color: "var(--success)" }}>$</span> docker compose up -d</p>
                <p className="mt-2" style={{ color: "var(--accent-primary)" }}>✓ MailDeck is running at http://localhost:3000</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-medium tracking-wider uppercase" style={{ color: "var(--accent-primary)" }}>Features</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl" style={{ color: "var(--text-primary)" }}>Everything you need</h2>
            <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>A complete email management solution that respects your privacy.</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card-luxe group p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg transition-shadow group-hover:shadow-glow-sm" style={{ background: "rgba(124, 58, 237, 0.10)", border: "1px solid rgba(124, 58, 237, 0.15)" }}>
                  <f.icon className="h-5 w-5" style={{ color: "var(--accent-primary)" }} />
                </div>
                <h3 className="mt-4 text-base font-semibold" style={{ color: "var(--text-primary)" }}>{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="text-sm font-medium tracking-wider uppercase" style={{ color: "var(--accent-primary)" }}>Get Started</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl" style={{ color: "var(--text-primary)" }}>Up and running in minutes</h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl" style={{ background: "rgba(124, 58, 237, 0.08)", border: "1px solid rgba(124, 58, 237, 0.15)" }}>
                  <s.icon className="h-6 w-6" style={{ color: "var(--accent-primary)" }} />
                </div>
                <div className="mt-3 font-mono text-2xs font-medium" style={{ color: "var(--text-muted)" }}>{s.num}</div>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="mx-auto max-w-2xl px-6">
          <div className="text-center">
            <p className="text-sm font-medium tracking-wider uppercase" style={{ color: "var(--accent-primary)" }}>FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold" style={{ color: "var(--text-primary)" }}>Frequently Asked Questions</h2>
          </div>
          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="card-luxe overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium transition-colors"
                  style={{ color: "var(--text-primary)" }}
                >
                  {faq.q}
                  <ChevronDown className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} style={{ color: "var(--text-muted)" }} />
                </button>
                {openFaq === i && (
                  <div className="animate-fade-in px-5 pb-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)", borderTop: "1px solid var(--border-subtle)" }}>
                    <div className="pt-4">{faq.a}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-sm" style={{ color: "var(--text-muted)" }}>
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded" style={{ background: "var(--accent-gradient)" }}>
              <Mail className="h-3 w-3 text-white" />
            </div>
            <span style={{ color: "var(--text-secondary)" }}>MailDeck</span>
          </div>
          <div>MIT License. Your emails, your server, your rules.</div>
        </div>
      </footer>
    </div>
  );
}
