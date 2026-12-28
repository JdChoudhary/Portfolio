import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Inter } from "next/font/google";
import type { Graph } from "schema-dts";
import "@/styles/globals.css";
import { absoluteUrl, cn } from "@/lib/utils";
import { JSON_LD_ID } from "@/config/json-ld";
import { SITE_INFO, X_HANDLE } from "@/config/site";
import { JsonLdScript } from "@/lib/json-ld";
import { Providers } from "@/components/providers";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";
import { NuqsAdapter } from "nuqs/adapters/next/app";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: SITE_INFO.title,
    template: `%s | ${SITE_INFO.name}`,
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  alternates: {
    types: {
      "application/rss+xml": "/rss",
    },
  },
  authors: [{ name: USER.displayName, url: SITE_INFO.url }],
  creator: USER.displayName,
  openGraph: {
    type: "website",
    url: SITE_INFO.url,
    siteName: SITE_INFO.name,
    title: SITE_INFO.title,
    description: SITE_INFO.ogDescription,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 1200,
        height: 1200,
        alt: SITE_INFO.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: SITE_INFO.title,
    description: SITE_INFO.ogDescription,
    images: [SITE_INFO.ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

const siteJsonLd: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": JSON_LD_ID.website,
      name: SITE_INFO.name,
      alternateName: ["Jagdeep Boadlia", "JD Choudhary | Jagdeep Boadlia"],
      url: SITE_INFO.url,
      description: SITE_INFO.description,
      inLanguage: "en",
      publisher: { "@id": JSON_LD_ID.person },
    },
    {
      "@type": "Person",
      "@id": JSON_LD_ID.person,
      name: USER.displayName,
      alternateName: [
        "Jagdeep Boadlia",
        "JD Boadlia",
        "Jagdeep Choudhary",
        "Jagdeep Choudhary (JD)",
      ],
      givenName: USER.firstName,
      familyName: USER.lastName,
      url: SITE_INFO.url,
      image: absoluteUrl(USER.avatar),
      jobTitle: USER.jobTitle,
      description: USER.bio,
      email: `mailto:${Buffer.from(USER.emailB64, "base64").toString("utf8")}`,
      telephone: Buffer.from(USER.phoneNumberB64, "base64").toString("utf8"),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sonipat",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "DCRUST, Murthal",
        url: "https://dcrustm.ac.in",
      },
      knowsAbout: [
        "Full-Stack Development",
        "Web Development",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Software Engineering",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Full-Stack Web Development Certification",
        credentialCategory: "certificate",
        recognizedBy: {
          "@type": "Organization",
          name: "ChaiCode",
          url: "https://www.chaicode.com",
        },
      },
      sameAs: SOCIAL_LINKS.filter((item) => item.sameAs).map(
        (item) => item.href,
      ),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        caveat.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <JsonLdScript data={siteJsonLd} />

        <Providers>
          {" "}
          <NuqsAdapter>{children}</NuqsAdapter>
        </Providers>
      </body>
    </html>
  );
}
