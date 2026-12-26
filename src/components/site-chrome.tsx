import { SiteNavbar } from "@/components/site-navbar";
import { Footer } from "@/components/Footer";
import { NoOrphanWords } from "@/components/ui/no-orphan-words";

/**
 * Navbar, main and footer shared by every route except the homepage (which renders its own header and footer).
 * Used by app/(site)/layout.tsx and app/not-found.tsx.
 */
export function SiteChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a href="#main-content" className="skip-link focus-ring">
        Skip to main content
      </a>

      <SiteNavbar />

      <main id="main-content" className="container-shell min-w-0 py-10">
        {children}
      </main>

      <Footer />
      <NoOrphanWords />
    </>
  );
}
