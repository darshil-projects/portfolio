import type { Metadata } from 'next';
import { Dancing_Script } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { Container } from '@/components/layout/container';
import { PageTransition } from '@/components/layout/page-transition';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { Notch } from '@/components/Notch';
import { JsonLd } from '@/lib/seo/json-ld';
import { rootMetadata } from '@/lib/seo/metadata';
import { SITE } from '@/data/site';
import { siteGraph } from '@/lib/seo/structured-data';
import { DEFAULT_THEME, THEME_SCRIPT } from '@/lib/theme';

// InterVariable (rsms.me), upright, every weight 100–900, preloaded.
// next/font names the family after this const: "interVariable". Renaming the
// const renames the family, so update the italic @font-face in globals.css too.
// globals.css reads --font-inter-variable into --font-sans, the only family.
const interVariable = localFont({
  src: '../fonts/InterVariable.woff2',
  variable: '--font-inter-variable',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
});

// The footer signature's face, and nothing else. Not preloaded: it sits at
// the bottom of every page.
const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: '500',
  variable: '--font-dancing-script',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = rootMetadata;

// Built as a list: Prettier's class sorter trims the space a template
// literal would need before a conditional class.
const htmlClass = [
  interVariable.variable,
  dancingScript.variable,
  'h-full',
  DEFAULT_THEME === 'dark' && 'dark',
]
  .filter(Boolean)
  .join(' ');

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The server renders the default theme; THEME_SCRIPT swaps in a saved one
    // before paint, which is why <html> ignores the hydration mismatch.
    <html
      lang={SITE.language}
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      className={htmlClass}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <JsonLd data={siteGraph()} />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Container>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </Container>
        <Notch />
      </body>
    </html>
  );
}
