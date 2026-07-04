import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dibakar Mallick | Computational Biologist & Developer",
  description: "Medical & Molecular Biology graduate with hands-on experience in clinical research, molecular biology, and computational drug design. Portfolio showcasing EGFR PROTAC Navigator and research projects.",
  keywords: ["Dibakar Mallick", "computational biology", "PROTAC", "EGFR", "clinical research", "molecular biology", "drug design"],
  authors: [{ name: "Dibakar Mallick" }],
  openGraph: {
    title: "Dibakar Mallick | Computational Biologist & Developer",
    description: "Portfolio of Dibakar Mallick — Medical & Molecular Biology researcher specializing in computational drug design, clinical research, and molecular biology.",
    type: "website",
    url: "https://dibakar.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
