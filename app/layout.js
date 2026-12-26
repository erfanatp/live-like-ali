import SiteFooter from "./site-footer";
import SiteShell from "./site-shell";
import "./globals.css";

export const metadata = {
  robots: process.env.GITHUB_PAGES === "true" ? { index: false, follow: false } : undefined,
  title: "Live Like Ali | Imam Ali ibn Abi Talib",
  description: "Discover the courage, compassion and sense of justice that shaped the life of Imam Ali.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body id="top">
    <SiteShell>{children}</SiteShell>
    <SiteFooter />
  </body></html>;
}
