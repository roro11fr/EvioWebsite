import type { Metadata } from 'next';
import { Manrope, Sora } from 'next/font/google';
import Nav from '@/components/layout/Nav/Nav';
import Footer from '@/components/layout/Footer/Footer';
import { dictionaries, homePath, portfolioPath, type Lang } from '@/lib/data';
import '@/app/globals.css';

// ── Fonts ────────────────────────────────────────────────────
// Headings: Sora (clear, firm geometric sans). Body: Manrope (readable at small sizes).
const sora = Sora({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

// ── Metadata ─────────────────────────────────────────────────
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export function buildMetadata(lang: Lang, page: 'home' | 'portfolio' = 'home'): Metadata {
  const dict = dictionaries[lang];
  const isPortfolio = page === 'portfolio';
  const title = isPortfolio ? dict.work.pageTitle : dict.meta.title;
  const description = isPortfolio ? dict.work.pageDescription : dict.meta.description;
  const paths = isPortfolio ? portfolioPath : homePath;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: paths[lang],
      languages: { ro: paths.ro, en: paths.en, 'x-default': paths.ro },
    },
    openGraph: {
      title,
      description,
      siteName: 'EVIO Production',
      locale: lang === 'ro' ? 'ro_RO' : 'en_US',
      type: 'website',
      url: paths[lang],
    },
  };
}

// ── Root Layout (shared by both languages) ───────────────────
export default function SiteShell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={`${sora.variable} ${manrope.variable}`}>
      <body>
        <Nav lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
