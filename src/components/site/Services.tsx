import { Sparkles, Layers, Compass, Code2 } from "lucide-react";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

const icons = [Sparkles, Layers, Compass, Code2];

export function Services() {
  const { lang } = usePrefs();
  const t = dict[lang].services;

  return (
    <section id="services" className="py-28 sm:py-36 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl reveal">
          <p className="text-xs tracking-[0.25em] uppercase text-primary">— {t.tag}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-medium text-gradient">{t.title}</h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div
                key={it.t}
                className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-medium">{it.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.d}</p>
                  <div className="mt-8 text-xs tracking-widest text-muted-foreground">0{i + 1}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
