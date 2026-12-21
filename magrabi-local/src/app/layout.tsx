import type { Metadata, Viewport } from 'next';
import { Public_Sans } from 'next/font/google';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { StoreProvider } from '@/lib/store';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/product.css';
import '@/styles/pages.css';

const publicSans = Public_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-public-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'MAGRABi local replica',
  description: 'Local, non-production replica of magrabi.com/ae-en for UI/UX baseline work.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={publicSans.variable}>
      <body>
        <StoreProvider>
          <SiteChrome>{children}</SiteChrome>
        </StoreProvider>
      </body>
    </html>
  );
}
