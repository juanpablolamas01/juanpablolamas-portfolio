import "./global.css"
import { Inter } from "next/font/google";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Analytics } from "@vercel/analytics/next"

// Variable font: all weights (100–900), italics and optical sizing
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Juan Pablo Lamas — Senior Product Designer (AI-Native, B2B SaaS)",
  description: "Senior Product Designer for B2B SaaS. A hybrid profile: product strategy, UX/UI, and design-to-code. I design AI features for end users and use AI (Claude Code) to prototype, validate, and ship real frontend.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
