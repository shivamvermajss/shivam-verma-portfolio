import type { Metadata } from "next";

export interface MetadataOptions {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title = "Shivam Verma | Full Stack Developer (MERN & Real-Time Systems)",
  description = "Full-stack software engineer specializing in the MERN stack, TypeScript, Next.js, scalable RESTful APIs, and real-time WebSocket architectures.",
  image,
  noIndex = false,
}: MetadataOptions = {}): Metadata {
  const images = image ? [{ url: image }] : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(images ? { images } : {}),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images } : {}),
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://shivam-verma-portfolio-six.vercel.app"
    ),
  };
}
