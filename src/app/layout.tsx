import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/site/chrome";
import { JsonLd, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const DESCRIPTION =
  "Edbard is an online learning platform where AI teaches you. Pick a course or add your own notes, and your AI tutor explains every lesson out loud on a live whiteboard, on web, iPhone and iPad.";

/* Only the site-wide defaults live here. Canonical and openGraph.url are set per page (see pageMeta),
   because children inherit anything set here and every page would otherwise point at "/". */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Edbard: personalized AI learning platform with your own AI tutor", template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "AI tutor",
    "AI learning platform",
    "personalized learning",
    "online learning",
    "AI teacher",
    "exam preparation",
    "learn from your own notes",
  ],
  category: "education",
  icons: { icon: "/brand/symbol-small-reversed.svg" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "Edbard: learn anything with your own AI tutor",
    description: "A personalized AI learning platform. Courses taught out loud on a live whiteboard, at your pace.",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Edbard: learn anything with your own AI tutor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edbard: learn anything with your own AI tutor",
    description: "A personalized AI learning platform. Courses taught out loud on a live whiteboard, at your pace.",
    images: ["/share.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/symbol.svg`,
  description: SITE_TAGLINE,
};

const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <JsonLd data={[orgLd, siteLd]} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
