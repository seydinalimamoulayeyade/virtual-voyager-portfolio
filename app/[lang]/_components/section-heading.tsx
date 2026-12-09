type Props = { id?: string; eyebrow: string; title: string; intro?: string };

// Titre de section commun : numéro façon console, titre, texte d'introduction facultatif.
export function SectionHeading({ id, eyebrow, title, intro }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <div className="max-w-[640px]">
        <p className="font-mono text-[13px] tracking-[.1em] text-accent">{eyebrow}</p>
        <h2 id={id} className="mt-3 text-[clamp(32px,4vw,44px)] leading-[1.1] font-bold tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {intro && <p className="max-w-[420px] text-fg-muted">{intro}</p>}
    </div>
  );
}
