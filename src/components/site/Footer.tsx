import { Github, Twitter, Linkedin } from "lucide-react";
import { dict } from "@/lib/i18n";
import { usePrefs } from "@/hooks/use-app-prefs";

export function Footer() {
  const { lang } = usePrefs();
  const t = dict[lang];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-muted-foreground">
        <div>
          <div className="font-display text-foreground text-base">Adam Carter</div>
          <div className="mt-0.5 text-xs">{t.footer.role}</div>
        </div>
        <div className="flex items-center gap-3">
          {[Github, Twitter, Linkedin].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-secondary hover:text-foreground transition"
              aria-label="Social link"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
        <div className="text-xs">
          © {new Date().getFullYear()} Adam Carter Studio. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
