import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { getContent } from "@/lib/content";
import { sharedClientContent } from "@/lib/content-client";
import { ContentProvider } from "@/components/providers/content-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, absoluteUrl, pageMeta } from "@/lib/seo";

// The whole site is static: every page is generated at build time, and the build fails
// if anything would need to render per request.
export const ensureStatic = "navigation";

// Body text. IBM Plex is not a variable font, so the weights in use are listed.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  display: "swap",
  preload: false, // only the heading font is preloaded
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// Small labels, meta and the shared button.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
  weight: ["400", "600"],
});

// Optional display font, currently unused: Franie by ThatThatType, Regular to Black. To change it, swap the files here.
// These are the "Franie Test" trial files: check the licence (ThatThatType.com) before launch.
// The files lack some punctuation (: ; ' " & ( ) /), which falls back to Plus Jakarta Sans (see --font-heading).
const display = localFont({
  src: [
    { path: "./fonts/franie/Franie-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/franie/Franie-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/franie/Franie-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/franie/Franie-ExtraBold.otf", weight: "800", style: "normal" },
    { path: "./fonts/franie/Franie-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  // Not used right now (headings use Plus Jakarta Sans), so do not preload the files.
  preload: false,
});

// Serif headings for the academic conference pages (app/conferences/[slug]).
const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
  weight: ["600"],
  style: ["normal"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "Atlas Global Summit 2026 | Medical & Health Sciences, Hyderabad",
    description:
      "Three days of talks, workshops and poster sessions for clinicians, nurses, midwives and researchers. 18–20 November 2026, Hyderabad and online.",
    path: "/",
  }),
  applicationName: SITE_NAME,
  // Pages set their own canonical address; without this, unknown pages would inherit the home page's.
  alternates: undefined,
  icons: {
    icon: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/apple-icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();
  return (
    // suppressHydrationWarning: browser extensions add attributes (e.g. inline styles) to <html> before
    // React loads. It only covers this element's own attributes, not the page inside it.
    <html lang="en" suppressHydrationWarning className={`${plexSans.variable} ${jakarta.variable} ${mono.variable} ${display.variable} ${serif.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FFFFFF] text-[#0a0f1c] antialiased font-sans selection:bg-[#0052ff] selection:text-[#FFFFFF]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL, logo: absoluteUrl("/icon-512.png") },
              { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: "en", publisher: { "@id": ORGANIZATION_ID } },
            ],
          }}
        />
        <ContentProvider value={sharedClientContent(content)}>
          <MotionProvider>{children}</MotionProvider>
        </ContentProvider>
      </body>
    </html>
  );
}
