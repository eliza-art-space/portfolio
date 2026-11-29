import type { Work } from "@/content/works";

/** Museum-style caption: Title, Year — Medium, Dimensions (only the parts that exist). */
export function Caption({ work, className = "" }: { work: Work; className?: string }) {
  const detail = [work.medium, work.dimensions].filter(Boolean).join(", ");
  return (
    <p className={`text-[13px] leading-relaxed text-stone ${className}`}>
      <span className="text-ink italic">{work.title}</span>
      {work.year && <>, {work.year}</>}
      {detail && (
        <>
          <span aria-hidden> — </span>
          {detail}
        </>
      )}
    </p>
  );
}
