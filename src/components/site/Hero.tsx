import { ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

export function Hero() {
  const { lang } = usePrefs();
  const t = dict[lang];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32 bg-hero grain">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 reveal">
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground">
            <span className="h-px w-8 bg-primary" />
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] text-gradient">
            {t.hero.title}
          </h1>
          <p className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed">
            {t.hero.sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition"
            >
              {t.cta.hire}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium hover:bg-secondary transition"
            >
              {t.cta.view}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 reveal">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-primary/15 blur-3xl" aria-hidden />
            <img
              src={heroImg}
              alt="Abstract premium artwork"
              width={1280}
              height={1280}
              className="relative rounded-[2rem] border border-border shadow-soft aspect-square object-cover"
            />
            <div className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 text-xs">
              <div className="text-muted-foreground">Currently</div>
              <div className="font-medium">Booking Q3 · 2026</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
