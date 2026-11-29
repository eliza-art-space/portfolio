import { site } from "@/content/site";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline/70 bg-paper/75 backdrop-blur-md supports-[backdrop-filter]:bg-paper/60">
      <div className="flex h-16 items-center justify-between gap-6 px-6 md:px-16">
        <a href="#top" className="display text-[22px] leading-none whitespace-nowrap md:text-2xl">
          {site.name}
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group relative text-[13px] text-ink/80 transition-colors duration-300 hover:text-ink"
        >
          LinkedIn <span aria-hidden>↗</span>
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-gallery group-hover:scale-x-100" />
        </a>
      </div>
    </header>
  );
}
