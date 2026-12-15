import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "PawFile — Every Dog Has a Story",
  description:
    "PawFile is a journal, training journey, and community for dog owners. Track progress, work with trainers, and tell your dog's story.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var s=JSON.parse(localStorage.getItem("pf-a11y")||"{}"),h=document.documentElement;h.style.fontSize=(s.size||112.5)+"%";if(s.hc)h.classList.add("hc");if(s.calm)h.classList.add("calm");if(s.spacious)h.classList.add("spacious")}catch(e){document.documentElement.style.fontSize="112.5%"}` }} />
      </head>
      <body className="min-h-screen bg-cream text-ink">
        <a href="#main" className="skip-link">Skip to main content</a>
        <Nav />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
