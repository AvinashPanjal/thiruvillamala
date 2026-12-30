import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./town.css";
import { MobileBottomNav } from "@/components/MobileBottomNav";

export const metadata: Metadata = {
  title: "Thiruvilwamala.Live | Local Digital Platform & Bus Timetable",
  description: "Independent local digital platform for Thiruvilwamala, Kerala. Sample bus timetables, connecting routes to Thrissur, Shoranur & local services.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 pb-16 md:pb-0 font-sans">
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
