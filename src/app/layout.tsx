import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Bengali, Noto_Sans_Devanagari } from 'next/font/google';
import '../styles/globals.css';
import { Providers } from './providers';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap', preload: true });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta', display: 'swap', preload: true });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });
const notoSansBengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-noto-sans-bengali', display: 'swap' });
const notoSansDevanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-noto-sans-devanagari', display: 'swap' });

export const metadata: Metadata = {
  title: { default: "AmarBazar | Everyday Marketplace", template: '%s | AmarBazar' },
  description: "Discover thoughtful finds, trusted sellers and everyday essentials at AmarBazar, a marketplace made for India.",
  keywords: ['AmarBazar', 'marketplace', 'ecommerce', 'India', 'online shopping'],
  authors: [{ name: 'Surajit' }],
  creator: 'Surajit',
  publisher: 'AmarBazar',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'AmarBazar',
    title: 'AmarBazar | Everyday Marketplace',
    description: 'Thoughtful finds, trusted sellers and everyday essentials.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AmarBazar Marketplace' }],
  },
  twitter: { card: 'summary_large_image', title: 'AmarBazar', description: 'Everyday discoveries, brought a little closer.', images: ['/og-image.png'] },
  icons: { icon: '/favicon.ico', shortcut: '/favicon-16x16.png', apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#100d09',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoSansBengali.variable} ${notoSansDevanagari.variable} font-sans antialiased`}>
        <Providers><div className="market-shell min-h-screen"><SiteHeader />{children}<SiteFooter /></div></Providers>
      </body>
    </html>
  );
}
