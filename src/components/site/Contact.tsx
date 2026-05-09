import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { z } from "zod";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  service: z.string().min(1).max(60),
  message: z.string().trim().min(1).max(1000),
});

export function Contact() {
  const { lang } = usePrefs();
  const t = dict[lang].contact;
  const f = t.form;
  const [submitting, setSubmitting] = useState(false);

  const services = dict[lang].services.items.map((s) => s.t);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(f.error);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(f.success);
      e.currentTarget?.reset?.();
    }, 700);
  };

  return (
    <section id="contact" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-14 lg:gap-20">
        {/* Left */}
        <div className="reveal">
          <p className="text-xs tracking-[0.25em] uppercase text-primary">— {t.tag}</p>
          <h2 className="mt-5 text-5xl sm:text-6xl font-medium leading-[1.05] text-foreground">
            {t.title}
            <br />
            <span className="italic font-display text-primary">{t.titleItalic}</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-base max-w-md leading-relaxed">{t.sub}</p>

          <div className="mt-12 space-y-5">
            {[
              { Icon: Mail, label: t.info.email, href: `mailto:${t.info.email}` },
              { Icon: Phone, label: t.info.phone, href: `tel:${t.info.phone.replace(/\s/g, "")}` },
              { Icon: MapPin, label: t.info.location },
            ].map(({ Icon, label, href }, i) => {
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm text-foreground/90">{label}</span>
                </>
              );
              return href ? (
                <a key={i} href={href} className="flex items-center gap-4 group">
                  {inner}
                </a>
              ) : (
                <div key={i} className="flex items-center gap-4">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — Form */}
        <form onSubmit={onSubmit} className="reveal space-y-6" noValidate>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label={f.name}>
              <input
                name="name"
                type="text"
                required
                maxLength={100}
                placeholder={f.namePh}
                className={inputCls}
              />
            </Field>
            <Field label={f.email}>
              <input
                name="email"
                type="email"
                required
                maxLength={255}
                placeholder={f.emailPh}
                className={inputCls}
              />
            </Field>
          </div>

          <Field label={f.service}>
            <div className="relative">
              <select name="service" required defaultValue="" className={`${inputCls} appearance-none pr-10`}>
                <option value="" disabled>
                  {f.servicePh}
                </option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <svg
                className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </Field>

          <Field label={f.message}>
            <textarea
              name="message"
              required
              maxLength={1000}
              rows={5}
              placeholder={f.messagePh}
              className={`${inputCls} resize-none`}
            />
          </Field>

          <button
            type="submit"
            disabled={submitting}
            className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition disabled:opacity-60"
          >
            {submitting ? "…" : f.send}
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-2xl border border-border bg-card/60 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
