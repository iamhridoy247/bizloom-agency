import type { Metadata } from "next";

export const baseUrl = new URL("https://devloom.netlify.app");
export const baseTitle = "Devloom | Websites That Turn Visitors Into Sales";
export const baseDescription =
  "Devloom builds fast, clear websites that help small businesses turn more visitors into customers, bookings, and sales.";

export function generatePageMetadata(page: {
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: baseUrl,
    title: {
      default: baseTitle,
      template: "%s | Devloom",
    },
    description: page.description,
    alternates: {
      canonical: baseUrl.href,
    },
    openGraph: {
      title: `${page.title} | Devloom`,
      description: page.description,
      url: baseUrl.href,
      siteName: "Devloom",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${baseUrl.href}og-image.png`,
          width: 1200,
          height: 630,
          alt: `${page.title} | Devloom`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Devloom`,
      description: page.description,
      creator: "@hridoy667",
      images: [`${baseUrl.href}og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Devloom",
  description: baseDescription,
  url: baseUrl.href,
  sameAs: [
    "https://github.com/hridoy667",
    "https://www.linkedin.com/in/ali-imam-hridoy-544217271/",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressRegion: "Bangladesh",
    addressCountry: "BD",
  },
} as const;
