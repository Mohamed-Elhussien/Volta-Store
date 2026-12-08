import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Script from "next/script";
import CartHydrator from "@/components/layout/CartHydrator";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Volta | Electronics worth keeping", template: "%s | Volta" },
  description: "Laptops, monitors, keyboards, audio and home appliances, chosen carefully and shipped fast.",
  openGraph: {
    type: "website",
    siteName: "Volta",
    title: "Volta | Electronics worth keeping",
    description: "Laptops, monitors, keyboards, audio and home appliances, chosen carefully and shipped fast.",
  },
};

/** On a refresh the browser normally restores the old scroll position. This starts at the top instead. */
const scrollToTopOnReload = `(function () {
  try {
    var nav = performance.getEntriesByType("navigation")[0];
    if (nav && nav.type === "reload") {
      var previous = history.scrollRestoration;
      history.scrollRestoration = "manual";
      window.addEventListener("load", function () {
        window.scrollTo(0, 0);
        setTimeout(function () { history.scrollRestoration = previous; }, 500);
      });
    }
  } catch (e) {}
})();`;

export const viewport: Viewport = {
  themeColor: "#17181B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-volt focus:px-4 focus:py-3 focus:font-bold print:hidden"
        >
          Skip to content
        </a>
        <Script id="scroll-top-on-reload" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: scrollToTopOnReload }} />
        <CartHydrator />
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
