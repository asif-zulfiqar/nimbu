import { DM_Sans, Geist, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/footer/Footer";
import LenisScrollWrapper from "@/components/LenisScrollWrapper";
import { site } from "@/config/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  ...(site.url && { metadataBase: new URL(site.url) }),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#6D28D9" };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${geist.variable} ${poppins.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <LenisScrollWrapper>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LenisScrollWrapper>
      </body>
    </html>
  );
}
