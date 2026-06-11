import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { startAuthentication } from "@simplewebauthn/browser";
import { Fingerprint, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppNav } from "@/components/AppNav";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { setSession } from "@/lib/session";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login · Astik" },
      { name: "description", content: "Authenticate with your passkey." },
    ],
    links: [{ rel: "canonical", href: "/login" }],
  }),
  component: () => (
    <I18nProvider>
      <Login />
    </I18nProvider>
  ),
});

function Login() {
  const { t } = useI18n();
  const nav = useNavigate();
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const chRes = await fetch("/api/login-challenge", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const { options, error: chErr } = await chRes.json();
      if (chErr) throw new Error(chErr);
      const cred = await startAuthentication({ optionsJSON: options });
      const vRes = await fetch("/api/login-verify", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, cred }),
      });
      const v = await vRes.json();
      if (!v.success) throw new Error(v.error || t.err_generic);
      setSession({ userId: v.userId, username: v.username });
      nav({ to: "/dashboard" });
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
            <Fingerprint className="size-6 text-primary-foreground" strokeWidth={2.3} />
          </div>
          <h1 className="text-2xl font-bold mb-1.5">{t.login_title}</h1>
          <p className="text-sm text-muted-foreground mb-6">{t.login_sub}</p>

          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="uid">{t.userid}</Label>
              <Input id="uid" required value={userId} onChange={(e) => setUserId(e.target.value)} placeholder={t.userid_ph} className="bg-secondary/40 border-border font-mono" />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-gradient-primary text-primary-foreground gap-2 shadow-glow">
              {loading ? (<><Loader2 className="size-4 animate-spin" /> {t.authing}</>) : (<><Fingerprint className="size-4" /> {t.cta_login}</>)}
            </Button>
          </form>

          {error && (
            <div className="mt-4 flex items-start gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg p-3">
              <AlertCircle className="size-4 mt-0.5 shrink-0" /> <span>{error}</span>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {t.no_account} <Link to="/signup" className="text-primary hover:underline">{t.signup}</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
