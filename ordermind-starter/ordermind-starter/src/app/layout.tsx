import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ORDERMIND | Manufacturing Intelligence", template: "%s | ORDERMIND" },
  description: "AI-assisted manufacturing order impact and recovery intelligence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
