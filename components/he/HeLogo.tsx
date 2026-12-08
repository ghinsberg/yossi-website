// The Hebrew wordmark, after the English one: two words in brushed gold with a tall gold bar between them (owner, 2026-12-09).
// Real text in the page's Hebrew heading font, so it stays sharp and a screen reader reads the name.

// The gold of the English logo file (public/images/yossi-ghinsberg-logo.svg), top to bottom.
const GOLD = "linear-gradient(to bottom, #f8e7a1 0%, #e9cc73 18%, #b7862f 50%, #d8ae53 78%, #7f5717 100%)";

export default function HeLogo({ name, className = "" }: { name: string; className?: string }) {
  const [first, ...rest] = name.trim().split(/\s+/);
  const word = "bg-clip-text text-transparent leading-none py-[0.12em]";
  return (
    <span
      className={`inline-flex items-center gap-[0.38em] font-heading font-extrabold tracking-[-0.01em] [filter:drop-shadow(0_2px_2px_rgb(0_0_0/0.45))] ${className}`}
    >
      <span className={word} style={{ backgroundImage: GOLD }}>
        {first}
      </span>
      <span aria-hidden="true" className="w-[0.075em] h-[1.75em] -translate-y-[0.14em] rounded-full" style={{ backgroundImage: GOLD }} />
      <span className={word} style={{ backgroundImage: GOLD }}>
        {rest.join(" ")}
      </span>
    </span>
  );
}
