import { ArrowUpRight } from "lucide-react";
import w1 from "@/assets/work1.jpg";
import w2 from "@/assets/work2.jpg";
import w3 from "@/assets/work3.jpg";
import w4 from "@/assets/work4.jpg";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

const imgs = [w1, w2, w3, w4];
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export function Work() {
  const { lang } = usePrefs();
  const t = dict[lang].work;

  return (
    <section id="work" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between gap-6 reveal">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-primary">— {t.tag}</p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-medium text-gradient">{t.title}</h2>
          </div>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-5">
          {t.items.map((it, i) => (
            <a
              key={it.t}
              href="#contact"
              className={`reveal group relative overflow-hidden rounded-3xl border border-border bg-card ${spans[i]}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={imgs[i]}
                  alt={it.t}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between">
                <div>
                  <div className="text-xs tracking-widest uppercase text-primary">{it.c}</div>
                  <h3 className="mt-1 text-2xl font-display">{it.t}</h3>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
