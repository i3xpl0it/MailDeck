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
  { icon: Server, title: "Deploy", desc: "One command: docker compose up. Works on any server, VPS, or home lab." },
  { icon: Lock, title: "Connect", desc: "Add your Gmail, Outlook, or IMAP accounts via OAuth or app passwords." },
  { icon: Brain, title: "Manage", desc: "Read, compose, and reply to all emails from one dashboard with local AI assistance." },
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
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Mail className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">MailDeck</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="hidden text-sm text-muted-foreground hover:text-foreground sm:block">Features</a>
            <a href="#how-it-works" className="hidden text-sm text-muted-foreground hover:text-foreground sm:block">How It Works</a>
            <a href="#faq" className="hidden text-sm text-muted-foreground hover:text-foreground sm:block">FAQ</a>
            <Link to="/login" className="text-sm font-medium text-primary hover:underline">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          One inbox. All accounts. <span className="text-primary">Yours forever.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Self-hosted unified email dashboard with local AI writing. Connect Gmail, Outlook, and IMAP accounts. Zero cost. Zero tracking. MIT licensed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/signup" className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Get Started
          </Link>
          <a href="#features" className="rounded-lg border px-6 py-3 text-sm font-medium transition-colors hover:bg-accent">
            Learn More
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Everything you need</h2>
          <p className="mt-2 text-center text-muted-foreground">A complete email management solution that respects your privacy.</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-lg border bg-card p-6 shadow-sm">
                <f.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center text-3xl font-bold">Up and running in minutes</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="mt-2 text-xs font-medium text-muted-foreground">Step {i + 1}</div>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-muted/30 py-20">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-center text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-12 space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-lg border bg-card">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium"
                >
                  {faq.q}
                  <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="border-t px-4 py-3 text-sm text-muted-foreground">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span>MailDeck</span>
          </div>
          <div>MIT License. Your emails, your server, your rules.</div>
        </div>
      </footer>
    </div>
  );
}
