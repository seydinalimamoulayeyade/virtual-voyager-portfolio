import type { Dictionary } from "../dictionaries/fr";

export function SiteFooter({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-line-muted bg-inset">
      <p className="mx-auto max-w-[1240px] px-8 py-6 font-mono text-xs text-fg-muted">{t.copyright}</p>
    </footer>
  );
}
