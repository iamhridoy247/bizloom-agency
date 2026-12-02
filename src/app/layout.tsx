import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Poppins, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SmoothScroll from '../components/SmoothScroll';
import { baseDescription, baseTitle, baseUrl, personJsonLd } from '../lib/metadata';


const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});


const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-poppins',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
  default: baseTitle,
  template: "%s | Devloom",
  },
  description: baseDescription,
  icons: {
    icon: '/favicon.svg',
  },
  keywords: [
    'Devloom',
    'website design',
    'conversion-focused websites',
    'small business websites',
    'website audit',
    'web design agency',
  ],
  openGraph: {
    title: baseTitle,
    description: baseDescription,
    url: baseUrl.href,
    siteName: 'Devloom',
    images: [
      {
        url: `${baseUrl.href}og-image.png`,
        width: 1200,
        height: 530,
        alt: 'Devloom — Websites That Turn Visitors Into Sales',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: baseTitle,
    description: baseDescription,
    creator: '@hridoy667',
    images: [`${baseUrl.href}og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": 'large',
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl.href,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans antialiased">
        {/* Lordicon Script */}
        <Script src="https://cdn.lordicon.com/lusqsztk.js" strategy="beforeInteractive" />
        
        {/* JSON-LD Script - এখানে <script> এর বদলে <Script> ব্যবহার করা হয়েছে এবং id দেওয়া হয়েছে */}
        <Script
          id="json-ld-metadata"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}