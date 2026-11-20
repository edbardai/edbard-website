import type { Metadata } from "next";

/* Shared SEO helpers: the site's canonical origin, per-page metadata and JSON-LD. */

/* The public origin of this marketing site. Set NEXT_PUBLIC_SITE_URL in production if it differs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://edbard.in").replace(/\/$/, "");
export const SITE_NAME = "Edbard";
export const SITE_TAGLINE = "Personalized AI learning platform with your own AI tutor";

const SHARE_IMAGE = { url: "/share.jpg", width: 1200, height: 630, alt: "Edbard: learn anything with your own AI tutor" };

type MetaInput = {
  /** The page title without the site name; the layout template adds " | Edbard". */
  title: string;
  description: string;
  /** The page's own path, e.g. "/pricing". Becomes its canonical URL. */
  path: string;
  /** Replaces the default share image, e.g. a course cover. */
  image?: { url: string; width?: number; height?: number; alt?: string };
  /** Use the title as written, without the template. */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

/**
 * Metadata for one page. Next merges metadata shallowly, so a page that sets openGraph replaces the layout's
 * whole object; this returns the full block (and twitter) so nothing is lost and the canonical is the page's own.
 */
export function pageMeta({ title, description, path, image, absoluteTitle, noindex }: MetaInput): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const img = image ? { width: 1200, height: 630, alt: title, ...image } : SHARE_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [img],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [img.url] },
  };
}

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** Keep a description to a snippet-friendly length, cut at a word. */
export function snippet(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).replace(/[,;:.\s]+$/, "")}…`;
}

/** A JSON-LD block. `<` is escaped so text from the API (course titles, summaries) can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: absoluteUrl(t.path),
  })),
});

export const faqPage = (items: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
