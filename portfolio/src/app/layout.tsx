import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';

import { personalInfo } from '@/data/portfolio';

import './globals.css';

const geistSans = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: `${personalInfo.name} | ${personalInfo.title}`,
  description: personalInfo.shortBio,
  metadataBase: new URL('https://richy-gs.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: personalInfo.shortBio,
    url: 'https://richy-gs.dev',
    locale: 'en_US',
    siteName: personalInfo.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: personalInfo.shortBio,
  },
};

export const viewport: Viewport = {
  themeColor: '#020617',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-surface text-white selection:bg-brand/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
