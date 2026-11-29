import { bio } from "@/content/site";

export function Bio({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      {bio.map((seg, i) =>
        typeof seg === "string" ? (
          seg
        ) : (
          <a
            key={i}
            href={seg.href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-ink underline decoration-ink/40 decoration-[1.5px] underline-offset-[5px] transition-colors duration-300 hover:decoration-ink"
          >
            {seg.text}
            <span aria-hidden className="ml-0.5 text-[0.8em] no-underline">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ),
      )}
    </p>
  );
}
