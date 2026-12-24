import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prathik C | AI / ML Developer Portfolio",
  description:
    "From Broken Pieces to a Complete Story — Interactive developer portfolio of Prathik C, Computer Engineering (AI & ML) undergraduate building intelligent systems and full-stack software.",
  keywords: [
    "Prathik C",
    "AI Developer",
    "ML Developer",
    "Portfolio",
    "SentinelAI",
    "AI Interview Analyzer",
    "Quiz Battle",
    "Python",
    "FastAPI",
    "Spring Boot",
    "React",
  ],
  openGraph: {
    title: "Prathik C | AI / ML Developer",
    description:
      "Building intelligent systems and meaningful software experiences. Interactive puzzle portfolio and recruiter quick view.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-[#f4f6f1] antialiased selection:bg-[#c8f135] selection:text-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
