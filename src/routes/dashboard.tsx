import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Fingerprint, LogOut, ShieldCheck, Copy, Check, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppNav } from "@/components/AppNav";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { clearSession, getSession, type Session } from "@/lib/session";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Astik" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <I18nProvider>
      <Dashboard />
    </I18nProvider>
  ),
});

function Dashboard() {
  const { t } = useI18n();
  const nav = useNavigate();
  const [session, setS] = useState<Session | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) { nav({ to: "/login" }); return; }
    setS(s);
  }, [nav]);

  if (!session) return null;

  const initial = session.username.charAt(0).toUpperCase();

  function copy() {
    navigator.clipboard.writeText(session!.userId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function logout() {
    clearSession();
    nav({ to: "/" });
  }

  return (
    <div className="min-h-screen">
      <AppNav />
      <main className="mx-auto max-w-3xl px-5 py-12 space-y-6">
        <div className="rounded-2xl glass shadow-card p-7 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 size-64 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <div className="relative flex items-start gap-5">
            <div className="size-16 rounded-2xl bg-gradient-primary grid place-items-center text-2xl font-bold text-primary-foreground shadow-glow">
              {initial}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs uppercase tracking-widest text-primary font-mono">{t.dash_session}</div>
              <h1 className="text-2xl font-bold truncate">{t.dash_welcome} {session.username}</h1>
              <div className="inline-flex items-center gap-1.5 mt-2 text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                <ShieldCheck className="size-3.5" /> {t.dash_verified}
              </div>
            </div>
            <Button variant="outline" onClick={logout} className="border-border bg-secondary/40 hover:bg-secondary gap-2">
              <LogOut className="size-4" /> {t.dash_logout}
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-xl glass p-5">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">{t.dash_id}</div>
            <div className="flex items-center justify-between gap-3">
              <code className="font-mono text-primary text-sm break-all">{session.userId}</code>
              <button onClick={copy} className="shrink-0 size-8 grid place-items-center rounded-md bg-secondary/60 hover:bg-secondary border border-border">
                {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4 text-muted-foreground" />}
              </button>
            </div>
          </div>
          <div className="rounded-xl glass p-5">
            <Fingerprint className="size-5 text-primary mb-2" />
            <div className="font-semibold text-sm">{t.dash_verified}</div>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{t.dash_secured}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Lock, label: "WebAuthn", v: "FIDO2" },
            { icon: ShieldCheck, label: "Attestation", v: "none" },
            { icon: Sparkles, label: "Origin", v: typeof window !== "undefined" ? window.location.hostname : "—" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl glass p-4">
              <s.icon className="size-4 text-primary mb-2" />
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
              <div className="font-mono text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
