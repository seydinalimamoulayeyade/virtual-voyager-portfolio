import type { Dictionary } from "../dictionaries/fr";
import { SectionHeading } from "./section-heading";

// Offres freelance présentées comme des services disponibles. Aucun tarif affiché.
export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-[1240px] scroll-mt-6 px-8 pt-24 pb-10">
      <SectionHeading id="services-title" eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {t.items.map((service) => (
          <article key={service.slug} className="flex flex-col gap-3.5 rounded-[10px] border border-line bg-surface p-6">
            <p className="flex justify-between font-mono text-xs text-fg-muted">
              <span>{service.slug}</span>
              <span className="text-success">● {t.available}</span>
            </p>
            <h3 className="text-[22px] font-bold tracking-[-0.01em]">{service.title}</h3>
            <p className="text-[15px] text-fg-muted">{service.text}</p>
            <p className="mt-auto border-t border-line pt-3.5 font-mono text-xs leading-relaxed text-fg-soft">{service.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
