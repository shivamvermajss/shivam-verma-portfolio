import type { Metadata } from "next";
import "./globals.css";
import { constructMetadata } from "@/lib/seo";
import { generatePersonJsonLd } from "@/lib/jsonld";
import { portfolioData } from "@/data/portfolioData";
import { BackgroundFoundation } from "@/components/primitives/BackgroundFoundation";
import { Navbar, SkipLink } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://shivam-verma-portfolio-six.vercel.app";
  const personJsonLd = generatePersonJsonLd(
    portfolioData.personal,
    portfolioData.socials.map((s) => s.url),
    siteUrl
  );

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans bg-[#070709] text-[#F5F5F7]">
        {personJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <BackgroundFoundation>
          <SkipLink />
          <Navbar />
          {children}
          <Footer />
        </BackgroundFoundation>
      </body>
    </html>
  );
}
