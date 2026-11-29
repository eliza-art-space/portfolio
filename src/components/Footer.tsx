import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline px-6 pt-16 pb-10 md:px-16">
      <p className="display text-[clamp(3rem,10vw,9rem)] leading-[0.9]">{site.name}</p>
      <div className="meta mt-10 flex flex-col gap-3 text-stone sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} {site.name}. All works © the artist.</span>
        <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-ink transition-opacity hover:opacity-60">LinkedIn ↗</a>
        <a href="#top" className="text-ink transition-opacity hover:opacity-60">Back to top ↑</a>
      </div>
    </footer>
  );
}
