import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.APP_URL ?? process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  ),
  title: "Vyuha AI — Agent Swarm Orchestrator",
  description:
    "Arrange a formation of AI agents around one goal: plan, delegate, validate, and synthesize — live.",
  icons: {
    icon: "/brand/vyuha-mark.svg",
    shortcut: "/brand/vyuha-mark.svg",
    apple: "/brand/vyuha-mark.svg",
  },
  openGraph: {
    title: "Vyuha AI — Agent formations for complex goals",
    description: "Turn one complex goal into a live, validated formation of AI agents.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyuha AI — Agent formations for complex goals",
    description: "Turn one complex goal into a live, validated formation of AI agents.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
