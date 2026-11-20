import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Building2, LifeBuoy, Mail, Newspaper, type LucideIcon } from "lucide-react";
import { CONTACT_EMAIL, Wrap } from "@/components/site/chrome";
import { BREAK, HEAD_GAP, PageHero, SectionHead } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Questions about Edbard, your account or using it at your school? Get in touch with the Edbard team.",
  path: "/contact",
});

const mail = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const TOPICS: { icon: LucideIcon; t: string; p: string; cta: string; subject: string }[] = [
  {
    icon: LifeBuoy,
    t: "Help with learning or your account",
    p: "Something not working, a lesson that looks wrong or a question about your plan or credits.",
    cta: "Get help",
    subject: "Help with Edbard",
  },
  {
    icon: Building2,
    t: "Schools, colleges and coaching centres",
    p: "Bring Edbard to your students, or build courses around your own syllabus and papers.",
    cta: "Talk to us",
    subject: "Edbard for our institution",
  },
  {
    icon: Newspaper,
    t: "Press and partnerships",
    p: "Stories, interviews and ways to work together.",
    cta: "Write to us",
    subject: "Press or partnership",
  },
];

function Topics() {
  return (
    <section className="pt-12 sm:pt-16">
      <Wrap>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {TOPICS.map((t) => (
            <li key={t.t}>
              <a href={mail(t.subject)} className="group flex h-full flex-col rounded-[22px] border border-line p-7 transition-colors hover:bg-[#fafbfc] sm:p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-wash text-accent">
                  <t.icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
                <h2 className="mt-6 text-[20px] font-semibold leading-[1.25] tracking-[-0.015em]">{t.t}</h2>
                <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-soft">{t.p}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                  {t.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function Direct() {
  return (
    <section className={`${BREAK} pb-24 sm:pb-32`}>
      <Wrap className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHead title="Other ways to reach us" />
        <dl className={`border-t border-line lg:mt-0 ${HEAD_GAP}`}>
          <div className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-[15px] text-faint">Email</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-[18px] font-semibold hover:text-accent">
                <Mail className="size-[18px] text-accent" strokeWidth={1.75} aria-hidden />
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-[15px] text-faint">Quick answers</dt>
            <dd>
              <Link href="/#faq" className="text-[18px] font-semibold hover:text-accent">
                Read the FAQ
              </Link>
            </dd>
          </div>
          <div className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-[15px] text-faint">Plans and billing</dt>
            <dd>
              <Link href="/pricing" className="text-[18px] font-semibold hover:text-accent">
                See pricing
              </Link>
            </dd>
          </div>
        </dl>
      </Wrap>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main>
      <PageHero
        actions={false}
        title="Get in touch"
        body="Questions about learning with Edbard, your account or using it with your students? Pick the topic that fits and we will get back to you."
      />
      <Topics />
      <Direct />
    </main>
  );
}
