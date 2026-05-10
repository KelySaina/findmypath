import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "FindMyPath — Personalized IT Learning Roadmaps",
  description: "Get a tailor-made learning path based on your skills, experience, and career goals in tech.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">
        <Providers>
          <main>{children}</main>
          <footer className="border-t border-surface-800 py-8 text-center text-sm text-surface-500">
            © 2026 FindMyPath. Built for learners, by learners.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
