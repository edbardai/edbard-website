import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    note: "Try it on real courses",
    points: ["Opens the first half of every course", "Narrated board lessons", "Quick checks"],
  },
  {
    name: "Plus",
    price: "$5",
    note: "per month",
    points: ["Every lesson of every course", "Learn on web, iPhone and iPad", "Explain it another way"],
    featured: true,
  },
  {
    name: "Pro",
    price: "$15",
    note: "per month",
    points: ["Everything in Plus", "1,000 credits a month to build your own courses", "Top-up packs when you need more"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1180px] px-5 py-20 sm:px-10 sm:py-28">
      <div className="max-w-[560px]">
        <p className="label text-accent">Pricing</p>
        <h2 className="serif mt-4 text-[clamp(2rem,4.4vw,3.5rem)]">Free to start</h2>
        <p className="mt-6 text-[1.125rem] leading-[1.6] text-soft">
          Begin with a course for nothing. Upgrade when you want the rest of it.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col rounded-[28px] border p-7 sm:p-8 ${
              p.featured ? "border-brand bg-brand text-white" : "border-line bg-white"
            }`}
          >
            <p className="text-lg font-semibold">{p.name}</p>
            <p className="serif mt-5 text-[3.25rem]">{p.price}</p>
            <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-faint"}`}>{p.note}</p>
            <ul className="mt-8 flex flex-1 flex-col gap-3.5">
              {p.points.map((t) => (
                <li key={t} className="flex gap-3 text-[0.97rem] leading-snug">
                  <Check className={`mt-0.5 size-[18px] shrink-0 ${p.featured ? "text-white" : "text-accent"}`} strokeWidth={2.4} />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href="#download"
              className={`btn mt-9 ${p.featured ? "bg-white text-brand" : "btn-secondary"}`}
            >
              {p.name === "Free" ? "Start free" : `Get ${p.name}`}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
