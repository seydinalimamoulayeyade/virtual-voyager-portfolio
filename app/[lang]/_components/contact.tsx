import type { Dictionary } from "../dictionaries/fr";

const EMAIL = "seydinalimamoulayeyade@gmail.com";
const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export function Contact({ t }: { t: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1240px] scroll-mt-6 px-8 pt-18 pb-24">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-8 rounded-[14px] border border-accent/40 bg-accent/5 p-[clamp(32px,5vw,64px)]">
        <div className="min-w-0 flex-[999_1_480px]">
          <p className="font-mono text-sm text-accent-bright">{t.prompt}</p>
          <h2 id="contact-title" className="mt-3 mb-3 text-[clamp(34px,4.5vw,48px)] leading-[1.05] font-bold tracking-[-0.03em]">
            {t.title}
          </h2>
          <p className="max-w-[560px] text-fg-muted">{t.text}</p>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-3 text-center">
          <a href={mailto(t.freelance.subject)} className="rounded-lg bg-accent px-5 py-4 font-bold text-accent-ink transition-colors hover:bg-accent-bright">
            {t.freelance.label}
          </a>
          <a href={mailto(t.job.subject)} className="rounded-lg border border-line bg-surface px-5 py-4 font-semibold transition-colors hover:border-accent">
            {t.job.label}
          </a>
          <p className="mt-1 flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs">
            {t.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-fg-muted hover:text-fg">
                {link.label} ↗
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
