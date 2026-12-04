import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Poppins, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SmoothScroll from '../components/SmoothScroll';
import ServiceWorkerCleanup from '../components/ServiceWorkerCleanup';
import { baseDescription, baseTitle, baseUrl, siteJsonLd } from '../lib/metadata';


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
  title: baseTitle,
  description: baseDescription,
  keywords: [
    'Bizloom',
    'web design agency',
    'business website design',
    'search engine optimization',
    'generative engine optimization',
    'AI search visibility',
    'video SEO',
  ],
  applicationName: 'Bizloom',
  category: 'Web design and search visibility services',
  creator: 'Bizloom',
  publisher: 'Bizloom',
  openGraph: {
    title: baseTitle,
    description: baseDescription,
    url: baseUrl.href,
    siteName: 'Bizloom',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: baseTitle,
    description: baseDescription,
    creator: '@hridoy667',
    images: [new URL('/opengraph-image', baseUrl).href],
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
        <ServiceWorkerCleanup />

        {/* Lordicon Script */}
        <Script src="https://cdn.lordicon.com/lusqsztk.js" strategy="afterInteractive" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}