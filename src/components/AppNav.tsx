import { Link, useRouterState } from "@tanstack/react-router";
import { Fingerprint, Languages } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function AppNav() {
  const { t, lang, setLang } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="size-9 rounded-lg bg-gradient-primary grid place-items-center shadow-glow">
            <Fingerprint className="size-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold">{t.brand}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{t.tagline}</div>
          </div>
        </Link>
        <nav className="hidden sm:flex items-center gap-1 text-sm">
          {[
            { to: "/signup", label: t.signup },
            { to: "/login", label: t.login },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-1.5 rounded-md transition ${
                path === l.to ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full glass hover:border-primary/40 transition"
        >
          <Languages className="size-3.5" />
          {t.lang_toggle}
        </button>
      </div>
    </header>
  );
}
