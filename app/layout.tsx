import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tesmodder",
  description:
    "Game mods, guides, and content for The Elder Scrolls, Fallout, Fable, and similar games.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
