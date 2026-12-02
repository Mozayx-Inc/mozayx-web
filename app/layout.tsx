import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-mozayx-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mozayx-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mozayx: Payment Protection for AI Agents",
  description:
    "AI agents pay in milliseconds with no chargebacks. Mozayx holds payment until delivery is verified and refunds you automatically if anything fails.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#000000] text-[#FCF5EE] selection:bg-[#B0F929]/25 selection:text-[#FCF5EE]">
        {children}
      </body>
    </html>
  );
}
