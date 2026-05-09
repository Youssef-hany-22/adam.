import { Quote } from "lucide-react";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

export function Testimonials() {
  const { lang } = usePrefs();
  const t = dict[lang].testimonials;

  return (
    <section id="testimonials" className="py-28 sm:py-36 bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl reveal">
          <p className="text-xs tracking-[0.25em] uppercase text-primary">— {t.tag}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-medium text-gradient">{t.title}</h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {t.items.map((it, i) => (
            <figure
              key={i}
              className="reveal relative rounded-3xl border border-border bg-card p-7 hover:border-primary/40 hover:-translate-y-1 transition-all duration-500"
            >
              <Quote className="h-7 w-7 text-primary/70" />
              <blockquote className="mt-5 text-foreground leading-relaxed">"{it.q}"</blockquote>
              <figcaption className="mt-7 pt-5 border-t border-border">
                <div className="font-medium">{it.a}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{it.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
