import portrait from "@/assets/portrait.jpg";
import { Counter } from "@/components/Counter";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

export function About() {
  const { lang } = usePrefs();
  const t = dict[lang].about;

  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 reveal">
          <div className="relative">
            <img
              src={portrait}
              alt="Portrait"
              width={896}
              height={1152}
              loading="lazy"
              className="rounded-3xl border border-border shadow-soft object-cover aspect-[4/5] w-full"
            />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-primary/20" aria-hidden />
          </div>
        </div>

        <div className="lg:col-span-7 reveal">
          <p className="text-xs tracking-[0.25em] uppercase text-primary">— {t.tag}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-medium leading-tight text-gradient">
            {t.title}
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-xl">{t.body}</p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-8">
            {t.stats.map((s) => (
              <div key={s.l}>
                <div className="text-3xl sm:text-4xl font-display text-foreground">
                  <Counter to={s.v} suffix={s.suf} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
