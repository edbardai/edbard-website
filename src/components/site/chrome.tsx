import Link from "next/link";
import { Menu } from "lucide-react";
import { Wordmark } from "@/components/ripple";
import { NavLink } from "@/components/site/nav-link";

/* The site chrome shared by every page: column, buttons, header and footer. */

/* Where sign-up and log-in live: the web app. Every "Start learning" button points here. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://platform.edbard.in";
/* Where educators build channels, visual course plans, and interactive lectures. */
export const CREATOR_STUDIO_URL = (process.env.NEXT_PUBLIC_CREATOR_STUDIO_URL ?? "https://creators.edbard.com").replace(/\/$/, "");
/* Log in only shows once there is a real app to log in to. */
export const HAS_APP = Boolean(process.env.NEXT_PUBLIC_APP_URL);

/* TODO(client): confirm the inbox for contact messages. */
export const CONTACT_EMAIL = "admin@edbard.in";

const NAV = [
  { href: "/courses", label: "Courses" },
  { href: "/creators", label: "Creators" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/personalized-learning", label: "Personalized learning" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>
);

export const pill = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors";
export const pillDark = `${pill} bg-ink text-white hover:bg-[#262a33]`;
export const pillLight = `${pill} bg-panel text-ink hover:bg-[#eceef2]`;
export const pillWhite = `${pill} bg-white text-brand hover:bg-[#e9ecf8]`;
export const pillGhost = `${pill} text-white ring-1 ring-inset ring-white/35 hover:bg-white/10`;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#eceef2] bg-white/90 backdrop-blur-md">
      <Wrap className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" className="text-[22px] leading-none" aria-label="Edbard home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] lg:flex">
          {NAV.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={CREATOR_STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full px-3 py-2 text-[14px] font-medium text-accent transition-colors hover:bg-accent-wash sm:inline-flex"
          >
            Creator Studio
          </a>
          {HAS_APP ? (
            <a href={APP_URL} className="hidden px-3 text-[15px] font-medium text-soft hover:text-ink sm:block">
              Log in
            </a>
          ) : null}
          <a href={APP_URL} className={`${pillDark} h-10 px-[18px] text-[14px]`}>
            Start learning free
          </a>
          <details className="relative lg:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full bg-panel [&::-webkit-details-marker]:hidden">
              <Menu className="size-[18px]" strokeWidth={1.75} />
              <span className="sr-only">Menu</span>
            </summary>
            <div className="absolute right-0 top-12 w-60 rounded-xl border border-line bg-white p-2 shadow-[0_16px_40px_-16px_rgba(15,17,21,0.25)]">
              {NAV.map((l) => (
                <NavLink key={l.href} href={l.href} label={l.label} className="block rounded-lg px-3 py-2.5 text-[15px] hover:bg-panel" />
              ))}
              <a
                href={CREATOR_STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-accent hover:bg-accent-wash"
              >
                Creator Studio
              </a>
              {HAS_APP ? (
                <a href={APP_URL} className="block rounded-lg px-3 py-2.5 text-[15px] hover:bg-panel sm:hidden">
                  Log in
                </a>
              ) : null}
            </div>
          </details>
        </div>
      </Wrap>
    </header>
  );
}

export function Footer() {
  const cols = [
    {
      h: "Learn",
      links: [
        { href: "/courses", label: "Browse courses" },
        { href: "/creators", label: "Explore creators" },
        { href: "/how-it-works", label: "How it works" },
        { href: "/ai-tutor", label: "AI tutor" },
        { href: "/exam-preparation", label: "Exam preparation" },
        { href: "/learn-from-your-notes", label: "Learn from your notes" },
        { href: "/personalized-learning", label: "Personalized learning" },
        { href: "/pricing", label: "Pricing" },
      ],
    },
    {
      h: "Company",
      links: [
        { href: CREATOR_STUDIO_URL, label: "Creator Studio" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
        { href: "/privacy", label: "Privacy" },
        { href: "/#faq", label: "FAQ" },
        ...(HAS_APP ? [{ href: APP_URL, label: "Log in" }] : []),
      ],
    },
  ];
  return (
    <footer>
      <Wrap>
        <div className="rounded-[28px] bg-brand px-6 py-14 text-center text-white sm:px-12 sm:py-24">
          <h2 className="mx-auto max-w-[760px] text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[60px]">
            Your AI tutor is ready when you are
          </h2>
          <p className="mx-auto mt-[18px] max-w-[520px] text-[18px] text-white/75 text-balance">
            Pick a course or bring your own notes. Free to start on web, iPhone and iPad.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={APP_URL} className={`${pillWhite} h-[52px] px-7 text-[16px]`}>
              Start learning free
            </a>
            <Link href="/courses" className={`${pillGhost} h-[52px] px-7 text-[16px]`}>
              Browse courses
            </Link>
          </div>
        </div>
      </Wrap>
      <Wrap className="grid grid-cols-2 gap-10 pb-8 pt-14 sm:grid-cols-[2fr_1fr_1fr] sm:pt-[72px]">
        <div className="col-span-2 sm:col-span-1">
          <span className="text-[22px]">
            <Wordmark />
          </span>
          <p className="mt-3.5 max-w-[300px] text-[15px] leading-[1.55] text-soft">
            The personalized AI learning platform. Your own tutor for any subject, teaching at the board.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <p className="text-[14px] text-faint">{c.h}</p>
            <ul className="mt-4 flex flex-col gap-3 text-[15px]">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Wrap>
      <Wrap className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eceef2] py-6 text-[14px] text-faint">
        <span>© 2026 Edbard</span>
        <Link href="/privacy" className="transition-colors hover:text-ink">
          Privacy Policy
        </Link>
      </Wrap>
    </footer>
  );
}
