import { Wordmark } from "@/components/ripple";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#checks", label: "Quick checks" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-20">
        <a href="#top" aria-label="Edbard home" className="text-[1.8rem] leading-none">
          <Wordmark />
        </a>
        <nav className="hidden items-center gap-10 text-[0.9375rem] font-medium text-soft md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5 sm:gap-6">
          <a href="#" className="hidden text-[0.9375rem] font-medium sm:block">
            Log in
          </a>
          <a href="#download" className="btn btn-primary btn-small">
            Get the app
          </a>
        </div>
      </div>
    </header>
  );
}
