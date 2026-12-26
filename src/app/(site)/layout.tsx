import { SiteChrome } from "@/components/site-chrome";

/** Every route except the homepage keeps the site navbar and footer. */
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteChrome>{children}</SiteChrome>;
}
