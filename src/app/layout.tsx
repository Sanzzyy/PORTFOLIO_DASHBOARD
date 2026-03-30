import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";

import AppSidebar from "@/components/App-sidebar";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sajid | Portfolio Dashboard",
  description: "Professional Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-[#0a0a0a] text-zinc-100 min-h-screen `}
      >
        <LanguageProvider>
          <SidebarProvider>
            <div className="flex min-h-screen w-full max-w-[1440px] py-10 mx-auto relative">
              <AppSidebar />

              <main className="flex-1 flex flex-col min-h-screen w-full relative ">
                {/* Header for mobile navigation */}
                <header className="flex h-14 items-center gap-4 border-b border-zinc-800/50 bg-[#0a0a0a] px-4 lg:hidden sticky top-0 z-10 w-full">
                  <SidebarTrigger className="text-zinc-400 hover:text-zinc-100" />
                  <div className="font-bold text-zinc-100 text-sm">
                    Sajid<span className="text-emerald-500">.</span>
                  </div>
                </header>

                {/* Main Content Area */}
                <div className="flex-1 w-full p-4 md:p-6 lg:p-8 ">
                  {children}
                </div>
              </main>
            </div>
          </SidebarProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
