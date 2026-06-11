import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { startRegistration } from "@simplewebauthn/browser";
import { Fingerprint, Loader2, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppNav } from "@/components/AppNav";
import { I18nProvider, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up · Astik" },
      { name: "description", content: "Create an Astik account and enroll your fingerprint." },
    ],
    links: [{ rel: "canonical", href: "/signup" }],
  }),
  component: () => (
    <I18nProvider>
      <Signup />
    </I18nProvider>
  ),
});

function Signup() {
  const { t } = useI18n();
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submitCreds(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!data.id) throw new Error(data.error || t.err_generic);
      setUserId(data.id);
      setStep(2);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function enrollPasskey() {
    if (!userId) return;
    setLoading(true); setError(null);
    try {
      const chRes = await fetch("/api/register-challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const { options, error: chErr } = await chRes.json();
      if (chErr) throw new Error(chErr);
      const cred = await startRegistration({ optionsJSON: options });
      const vRes = await fetch("/api/register-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, cred }),
      });
      const v = await vRes.json();
      if (!v.verified) throw new Error(v.error || t.err_generic);
      setDone(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AppNav />
      <main className="mx-auto max-w-md px-5 py-12">
        <div className="rounded-2xl glass shadow-card p-7">
          <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center mb-5 shadow-glow">
            <ShieldCheck className="size-6 text-primary-foreground" strokeWidth={2.3} />
          </div>
          <h1 className="text-2xl font-bold mb-1.5">{t.signup_title}</h1>
          <p className="text-sm text-muted-foreground mb-6">{t.signup_sub}</p>

          <div className="flex items-center gap-2 mb-6">
            <StepDot active={step >= 1} done={step > 1} n={1} />
            <div className="flex-1 h-px bg-border" />
            <StepDot active={step >= 2} done={done} n={2} />
          </div>

          {step === 1 && (
            <form onSubmit={submitCreds} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="u">{t.username}</Label>
                <Input id="u" required value={username} onChange={(e) => setUsername(e.target.value)} className="bg-secondary/40 border-border" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p">{t.password}</Label>
                <Input id="p" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="bg-secondary/40 border-border" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-gradient-primary text-primary-foreground gap-2 shadow-glow">
                {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
                {t.continue}
              </Button>
            </form>
          )}

          {step === 2 && !done && (
            <div className="space-y-4 text-center">
              <div className="mx-auto size-24 rounded-full bg-gradient-primary/20 border border-primary/40 grid place-items-center">
                <Fingerprint className="size-12 text-primary animate-pulse" />
              </div>
              <p className="text-sm text-muted-foreground">
                {t.dash_id}: <code className="font-mono text-primary">{userId}</code>
              </p>
              <Button onClick={enrollPasskey} disabled={loading} className="w-full bg-gradient-primary text-primary-foreground gap-2 shadow-glow">
                {loading ? (<><Loader2 className="size-4 animate-spin" /> {t.enrolling}</>) : (<><Fingerprint className="size-4" /> {t.register_pk}</>)}
              </Button>
            </div>
          )}

          {done && (
            <div className="text-center space-y-4">
              <div className="mx-auto size-16 rounded-full bg-primary/20 grid place-items-center">
                <ShieldCheck className="size-8 text-primary" />
              </div>
              <p className="text-sm">{t.pk_registered}</p>
              <div className="rounded-lg bg-secondary/40 border border-border p-3 text-left">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{t.dash_id}</div>
                <code className="font-mono text-sm text-primary break-all">{userId}</code>
              </div>
              <Button onClick={() => nav({ to: "/login" })} className="w-full bg-gradient-primary text-primary-foreground gap-2 shadow-glow">
                {t.login} <ArrowRight className="size-4" />
              </Button>
            </div>
          )}

          {error && (
            <div className="mt-4 flex items-start gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg p-3">
              <AlertCircle className="size-4 mt-0.5 shrink-0" /> <span>{error}</span>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {t.have_account} <Link to="/login" className="text-primary hover:underline">{t.login}</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function StepDot({ active, done, n }: { active: boolean; done: boolean; n: number }) {
  return (
    <div className={`size-7 rounded-full grid place-items-center text-xs font-semibold border transition ${
      done ? "bg-primary text-primary-foreground border-primary" :
      active ? "bg-primary/20 text-primary border-primary" :
      "bg-secondary/40 text-muted-foreground border-border"
    }`}>{n}</div>
  );
}
