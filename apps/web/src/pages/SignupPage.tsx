import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(email, password, name);
      navigate("/app/inbox");
    } catch {
      setError("Registration failed. It may be disabled or the email is already in use.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ backgroundColor: "var(--bg-base)" }}>
      <div className="pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "600px", height: "600px", background: "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)" }} />

      <div className="relative w-full max-w-sm space-y-8 animate-fade-in">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--accent-gradient)" }}>
              <Mail className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>MailDeck</span>
          </Link>
          <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="card-luxe space-y-5 p-6">
          {error && (
            <div className="rounded-lg px-4 py-2.5 text-sm" style={{ background: "rgba(239, 68, 68, 0.10)", border: "1px solid rgba(239, 68, 68, 0.20)", color: "var(--danger)" }}>
              {error}
            </div>
          )}
          <div>
            <label htmlFor="name" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input-luxe mt-1.5"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-luxe mt-1.5"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="input-luxe mt-1.5"
              placeholder="Min. 8 characters"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary flex w-full items-center justify-center gap-2">
            {loading ? "Creating account..." : (
              <>Create Account <ArrowRight className="h-4 w-4" /></>
            )}
          </button>
        </form>

        <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>
          Already have an account?{" "}
          <Link to="/login" className="font-medium transition-colors hover:text-white" style={{ color: "var(--accent-primary)" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
