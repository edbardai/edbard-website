import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/site/chrome";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Edbard: personalized AI learning platform with your own AI tutor",
  description:
    "Edbard is an online learning platform where AI teaches you. Pick a course or add your own notes, and your AI tutor explains every lesson out loud on a live whiteboard, on web, iPhone and iPad.",
  icons: { icon: "/brand/symbol-small-reversed.svg" },
  openGraph: {
    title: "Edbard: learn anything with your own AI tutor",
    description: "A personalized AI learning platform. Courses taught out loud on a live whiteboard, at your pace.",
    type: "website",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
