'use client';

import { usePathname } from 'next/navigation';
import { AnnouncementBars, Header } from './Header';
import { Footer, UspPanel } from './Footer';
import { MobileMenu } from './MegaMenu';
import { ChatLauncher, CookieConsent, LocaleModal, LoginDrawer, MiniCart, SearchOverlay, Toast } from './Overlays';

/** Routes that use the stripped "funnel" header on the live site (eye-test booking, checkout). */
const FUNNEL = ['/book-eyetest', '/checkout'];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const funnel = FUNNEL.some((r) => pathname.startsWith(r));
  return (
    <>
      {!funnel && (
        <>
          <AnnouncementBars />
          <Header />
        </>
      )}
      <main className="page">{children}</main>
      {!funnel && <UspPanel />}
      <Footer />
      <SearchOverlay />
      <LoginDrawer />
      <MiniCart />
      <MobileMenu />
      <LocaleModal />
      <CookieConsent />
      <ChatLauncher />
      <Toast />
    </>
  );
}
