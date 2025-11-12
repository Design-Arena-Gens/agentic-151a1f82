import "./globals.css";
import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { PropsWithChildren } from "react";
import { MotionProvider } from "../components/motion-provider";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend"
});

export const metadata: Metadata = {
  title: "LuxeVoyage Social Studio",
  description:
    "Generate bespoke luxury travel narratives, captions, and content calendars for social media campaigns."
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" className={lexend.variable}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
