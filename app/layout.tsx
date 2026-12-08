import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { HideOnHome } from "@/components/hide-on-home";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["italic"],
});

const SOCIAL_TITLE = "Eugene Chivurayise | Design, Development & Creative Technology";
const SOCIAL_DESCRIPTION =
  "A creative mind with a technical foundation, exploring the intersection of design, technology and human experiences.";

export const metadata: Metadata = {
  title: {
    default: "Eugene Chivurayise — Creative Developer & Designer",
    template: "%s · Eugene Chivurayise",
  },
  description:
    "Eugene Chivurayise is an ICT and Media student based in the Netherlands, exploring UX/UI design, front-end development, creative technology and interactive digital experiences.",
  openGraph: {
    type: "website",
    siteName: "Eugene Chivurayise",
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Nav />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <HideOnHome>
          <Footer />
        </HideOnHome>
      </body>
    </html>
  );
}
