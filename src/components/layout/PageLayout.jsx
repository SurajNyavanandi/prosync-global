import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ScrollToTop, SEO, CookieConsent } from "../common";

/**
 * Shared page wrapper providing consistent header, footer, SEO, JSON-LD,
 * cookie consent, and Framer Motion reduced-motion support.
 */
export function PageLayout({ children, title, description, canonical, noindex = false, jsonLd = null }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-brand-text-dark overflow-x-clip">
        <SEO title={title} description={description} canonical={canonical} noindex={noindex} jsonLd={jsonLd} />
        <Navbar />
        <main className="flex-1 pt-[72px] overflow-x-clip">{children}</main>
        <Footer />
        <ScrollToTop />
        <CookieConsent />
      </div>
    </MotionConfig>
  );
}
