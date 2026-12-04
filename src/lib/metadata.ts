import type { Metadata } from "next";
import { faqItems } from "./faq";

export const baseUrl = new URL("https://devloom.netlify.app/");
export const baseTitle = "Bizloom | Web Design, SEO & AI Search Optimization";
export const baseDescription =
  "Bizloom builds fast, conversion-focused business websites with Google SEO, AI search optimization (GEO), and video SEO. Launch in 7 or 14 days, or get a standalone visibility audit.";

export function generatePageMetadata(page: {
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: baseUrl,
    title: `${page.title} | Bizloom`,
    description: page.description,
    alternates: {
      canonical: baseUrl.href,
    },
    openGraph: {
      title: `${page.title} | Bizloom`,
      description: page.description,
      url: baseUrl.href,
      siteName: "Bizloom",
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Bizloom`,
      description: page.description,
      creator: "@hridoy667",
      images: [new URL("/opengraph-image", baseUrl).href],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

const services = [
  {
    name: "Website design and development",
    description:
      "Fast, Responsive, mobile-first business websites designed to turn visitors into leads, bookings, and sales.Chatbots for lead capture, booking, and payments can be integrated into the website or a CRM.",
  },
  {
    name: "Search engine optimization",
    description:
      "Technical and on-page SEO audits, keyword and page planning, and prioritized improvements for Google search visibility.",
  },
  {
    name: "Generative engine optimization",
    description:
      "AI search visibility audits, structured data, and clear service content that helps buyers understand a business.",
  },
  {
    name: "Video SEO",
    description:
      "Video and channel audits, search-focused titles and chapters, transcripts, and video structured data.",
  },
];

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${baseUrl.href}#organization`,
      name: "Bizloom",
      url: baseUrl.href,
      description: baseDescription,
      logo: {
        "@type": "ImageObject",
        url: new URL("/icon.png", baseUrl).href,
      },
      areaServed: {
        "@type": "Place",
        name: "Worldwide",
      },
      knowsAbout: [
        "Website design and development",
        "Search engine optimization",
        "Generative engine optimization",
        "Video SEO",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Website and search visibility services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            ...service,
            provider: { "@id": `${baseUrl.href}#organization` },
            areaServed: "Worldwide",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl.href}#website`,
      name: "Bizloom",
      url: baseUrl.href,
      description: baseDescription,
      inLanguage: "en",
      publisher: { "@id": `${baseUrl.href}#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${baseUrl.href}#faq`,
      mainEntity: faqItems.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
} as const;
