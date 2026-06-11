import { createFileRoute, Link } from "@tanstack/react-router";
import { Fingerprint, ShieldCheck, Languages, ArrowRight, Github, KeyRound, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppNav } from "@/components/AppNav";
import { I18nProvider, useI18n } from "@/lib/i18n";
import heroImage from "@/assets/hero-fingerprint.jpg";

const TITLE = "Astik — Biometric Verification";
const DESCRIPTION = "Passwordless authentication powered by WebAuthn passkeys and on-device biometrics.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  component: () => (
    <I18nProvider>
      <Home />
    </I18nProvider>
  ),
});

function Home() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen">
      <AppNav />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-mono text-primary">
              <ShieldCheck className="size-3.5" /> FIDO2 · WebAuthn · Passkeys
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.05]">
              {t.home_h1}<br />
              <span className="text-gradient">{t.home_h1b}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">{t.home_sub}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 gap-2 shadow-glow">
                  {t.cta_signup} <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-border bg-secondary/40 hover:bg-secondary gap-2">
                  <Fingerprint className="size-4" /> {t.cta_login}
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-5 pt-2 text-sm text-muted-foreground">
              {["Touch ID", "Windows Hello", "Android Fingerprint", "Hardware keys"].map((x) => (
                <div key={x} className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-primary" />{x}</div>
              ))}
            </div>
          </div>
          <div className="relative animate-float">
            <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-card glass">
              <img src={heroImage} alt="Glowing fingerprint biometric scan" width={1536} height={1536} className="w-full h-auto" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-border/50">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: KeyRound, t: t.feat1_t, d: t.feat1_d },
            { icon: Fingerprint, t: t.feat2_t, d: t.feat2_d },
            { icon: Languages, t: t.feat3_t, d: t.feat3_d },
          ].map(({ icon: Icon, t: title, d }) => (
            <div key={title} className="rounded-xl glass p-6 hover:border-primary/40 transition">
              <div className="size-10 rounded-lg bg-gradient-primary grid place-items-center mb-4 shadow-glow">
                <Icon className="size-5 text-primary-foreground" strokeWidth={2.2} />
              </div>
              <h3 className="font-semibold mb-1.5">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border/50">
        <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-primary" />
            © {new Date().getFullYear()} Astik · Built by Shashank Khanna
          </div>
          <a
            href="https://github.com/shashankkhanna1001/Astik_biometric_verfication"
            target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition"
          >
            <Github className="size-4" /> {t.cta_repo}
          </a>
        </div>
      </footer>
    </div>
  );
}
