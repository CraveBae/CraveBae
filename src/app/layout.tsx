import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Noto_Sans_Telugu } from "next/font/google";
import { RegisterSW } from "@/components/RegisterSW";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display-face", subsets: ["latin"], weight: ["500", "700", "800"] });
const body = Geist({ variable: "--font-body", subsets: ["latin"] });
const telugu = Noto_Sans_Telugu({ variable: "--font-telugu", subsets: ["telugu"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "Cravebae · Saw it. Craved it. Found it.",
  description: "Paste a food reel. Cravebae finds the dish and the spot, then takes you there on Maps, Zomato or Swiggy.",
  applicationName: "Cravebae",
  appleWebApp: { capable: true, title: "Cravebae", statusBarStyle: "black-translucent" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0d0a09",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${telugu.variable} antialiased`}>
      <body className="min-h-dvh">
        <div className="ambient" aria-hidden />
        <div className="grain" aria-hidden />
        <div className="relative z-10">{children}</div>
        <RegisterSW />
      </body>
    </html>
  );
}
