import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";
import "./refinements.css";
import "./vibrance.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Tialuxe Tech | Adetunji Tiamiyu, full-stack WordPress developer in Lagos", template: "%s | Tialuxe Tech" },
  description: "Adetunji Tiamiyu builds WordPress sites, online stores and Next.js front ends from Lagos, Nigeria. This is the portfolio. Each project says what the job was and what I did.",
  authors: [{ name: "Adetunji Tiamiyu" }],
  openGraph: { title: "Tialuxe Tech | Adetunji Tiamiyu, full-stack WordPress developer in Lagos", description: "Adetunji Tiamiyu builds WordPress sites, online stores and Next.js front ends from Lagos, Nigeria. This is the portfolio. Each project says what the job was and what I did.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}><body><ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange><a className="skip-link" href="#main">Skip to content</a><SmoothScroll /><SiteHeader />{children}<footer className="site-footer"><div className="section-shell footer-inner"><div><Link className="footer-brand" href="/">TIALUXE <span>TECH.</span></Link><p>Websites built with care, and kept that way.</p></div><div className="footer-links"><Link href="/#about">About</Link><Link href="/work">Work</Link><Link href="/#contact">Contact</Link><a href="https://github.com/tialuxetech" target="_blank" rel="noreferrer">GitHub ↗</a></div><span className="footer-small">© {new Date().getFullYear()} Tialuxe Tech · Adetunji Tiamiyu · Lagos, Nigeria</span></div></footer></ThemeProvider></body></html>;
}
