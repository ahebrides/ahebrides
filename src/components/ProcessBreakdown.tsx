import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { PortfolioImage } from "@/data/portfolio";

/**
 * A numbered production breakdown (e.g. HOW ERASED WAS MADE.): two cards,
 * then three, each shown whole at its native ratio. Every card opens in a
 * full-screen viewer so text-heavy cards (the script) stay readable.
 */

export interface BreakdownStep extends PortfolioImage {
  number?: string;
  title?: string;
  summary?: string;
  label?: string;
}

const srcSetOf = (s: BreakdownStep) =>
  s.srcSmall && s.smallWidth && s.width ? `${s.srcSmall} ${s.smallWidth}w, ${s.src} ${s.width}w` : undefined;

const Card = ({
  step,
  index,
  sizes,
  onOpen,
}: {
  step: BreakdownStep;
  index: number;
  sizes: string;
  onOpen: (i: number, from: HTMLElement) => void;
}) => (
  <li>
    <button
      type="button"
      onClick={(e) => onOpen(index, e.currentTarget)}
      className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <span className="sr-only">Enlarge </span>
      <img
        src={step.src}
        srcSet={srcSetOf(step)}
        sizes={sizes}
        alt={step.alt}
        width={step.width}
        height={step.width ? Math.round(step.width * 1.25) : undefined}
        loading="lazy"
        decoding="async"
        style={{ aspectRatio: step.ratio }}
        className="w-full h-auto object-contain bg-background"
      />
      <span className="flex items-baseline justify-between gap-4 mt-3">
        <span className="text-foreground font-medium tracking-tight">
          <span className="font-mono text-xs text-muted-foreground mr-3">{step.number}</span>
          {step.title}
        </span>
        <span aria-hidden="true" className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
          Enlarge +
        </span>
      </span>
      {step.summary && <span className="block text-foreground/65 font-light text-sm leading-relaxed mt-2">{step.summary}</span>}
    </button>
  </li>
);

const ProcessBreakdown = ({
  id,
  title,
  subtitle,
  intro,
  steps,
}: {
  id: string;
  title: string;
  subtitle: string;
  intro?: string;
  steps: BreakdownStep[];
}) => {
  const [open, setOpen] = useState<number | null>(null);
  // The viewer has no Radix trigger, so focus is returned to the card that opened it.
  const opener = useRef<HTMLElement | null>(null);
  const openAt = (i: number, from: HTMLElement) => {
    opener.current = from;
    setOpen(i);
  };
  const first = steps.slice(0, 2);
  const rest = steps.slice(2);
  const current = open === null ? null : steps[open];
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + steps.length) % steps.length));

  return (
    <div aria-labelledby={`${id}-title`} role="region" className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-12 gap-6 md:gap-16 mb-10 md:mb-14 items-end">
        <div className="md:col-span-7">
          <h3 id={`${id}-title`} className="heading-display text-foreground text-3xl md:text-5xl leading-tight uppercase">
            {title}
          </h3>
          <p className="text-foreground/80 font-light text-lg md:text-xl mt-3">{subtitle}</p>
        </div>
        {intro && <p className="md:col-span-5 text-foreground/65 font-light leading-relaxed">{intro}</p>}
      </div>

      <ol className="grid sm:grid-cols-2 gap-x-6 md:gap-x-8 gap-y-12">
        {first.map((s, i) => (
          <Card key={s.src} step={s} index={i} sizes="(min-width: 1280px) 560px, (min-width: 640px) 50vw, 100vw" onOpen={openAt} />
        ))}
      </ol>
      <ol start={3} className="grid sm:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-12 mt-12">
        {rest.map((s, i) => (
          <Card key={s.src} step={s} index={i + 2} sizes="(min-width: 1280px) 370px, (min-width: 640px) 33vw, 100vw" onOpen={openAt} />
        ))}
      </ol>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/95" />
          <Dialog.Content
            className="fixed inset-0 z-[61] flex flex-col focus:outline-none"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              opener.current?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
          >
            <div className="flex items-center justify-between gap-4 px-4 md:px-8 h-16 shrink-0">
              <Dialog.Title className="text-foreground text-sm tracking-widest uppercase">
                {current && `${current.number} · ${current.title}`}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                {title} Card {open === null ? "" : open + 1} of {steps.length}. Use the arrow keys for the next card.
              </Dialog.Description>
              <Dialog.Close className="text-foreground text-sm tracking-widest uppercase min-h-[44px] px-3 hover:text-accent">
                Close ✕
              </Dialog.Close>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center px-4 md:px-8">
              {current && (
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 px-4 md:px-8 h-20 shrink-0">
              <button type="button" onClick={() => go(-1)} className="min-h-[44px] px-3 text-sm tracking-widest uppercase text-foreground hover:text-accent">
                ← Previous
              </button>
              <span className="text-xs font-mono text-muted-foreground">
                {open === null ? "" : open + 1} / {steps.length}
              </span>
              <button type="button" onClick={() => go(1)} className="min-h-[44px] px-3 text-sm tracking-widest uppercase text-foreground hover:text-accent">
                Next →
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default ProcessBreakdown;
