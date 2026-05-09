import { useEffect, useState } from "react";
import { Moon, Sun, Languages, Menu, X } from "lucide-react";
import { usePrefs } from "@/hooks/use-app-prefs";
import { dict } from "@/lib/i18n";

export function Header() {
  const { theme, setTheme, lang, setLang } = usePrefs();
  const t = dict[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#work", label: t.work },
    { href: "#about", label: t.about },
    { href: "#services", label: t.services },
    { href: "#testimonials", label: t.testimonials },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all ${
            scrolled ? "glass shadow-soft" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary shadow-glow" />
            <span>Adam<span className="text-primary">.</span></span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs uppercase tracking-wider hover:bg-secondary transition"
              aria-label="Toggle language"
            >
              <Languages className="h-3.5 w-3.5" />
              {lang === "en" ? "AR" : "EN"}
            </button>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-secondary transition"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border"
              aria-label="Menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 animate-fade-in">
            <nav className="flex flex-col gap-3 text-sm">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-1 text-muted-foreground hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => setLang(lang === "en" ? "ar" : "en")}
                className="mt-2 self-start rounded-full border border-border px-3 py-1.5 text-xs uppercase tracking-wider"
              >
                {lang === "en" ? "العربية" : "English"}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
