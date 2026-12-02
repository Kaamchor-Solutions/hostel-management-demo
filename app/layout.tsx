import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { RoleProvider } from "@/components/RoleContext";
import { Header } from "@/components/Header";
import { Sidebar, MobileNav } from "@/components/Sidebar";
import { OnboardingGuide } from "@/components/OnboardingGuide";


export const metadata: Metadata = {
  title: "HostelOS — Hostels Made Simple for Colleges",
  description: "See attendance, food, complaints and fees for all hostels. Demo with sample data.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbfd",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#fbfbfd] overflow-x-clip">
        <RoleProvider>
          <OnboardingGuide />
          <Header />
          <div className="mx-auto max-w-[1400px] w-full flex gap-6 px-4 sm:px-6 pb-28 md:pb-10 pt-4 flex-1 min-w-0">
            <Sidebar />
            <main className="flex-1 min-w-0 overflow-x-clip">{children}</main>
          </div>
          <MobileNav />
          <footer className="border-t border-black/[0.06] bg-white/70 backdrop-blur hidden md:block">
            <div className="mx-auto max-w-[1400px] px-6 h-10 flex items-center justify-between gap-4 text-[11px] text-[#6e6e73] leading-none">
              <span className="truncate">© 2026 HostelOS • Demo • <span className="font-semibold text-[#424245]">Sample Data</span></span>
              <span className="hidden lg:inline whitespace-nowrap">Made for colleges • No manual registers</span>
            </div>
          </footer>
        </RoleProvider>
      </body>
    </html>
  );
}
