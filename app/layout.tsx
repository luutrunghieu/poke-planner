import type { Metadata } from "next";
import { Bai_Jamjuree } from "next/font/google";

import Header from "@/components/common/header";
import { Toaster } from "@/components/ui/sonner";
import QueryClientProvider from "@/providers/react-query-provider";
import { ThemeProvider } from "@/providers/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Poke Planner",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  fallback: ["sans-serif"],
  variable: "--font-bai-jamjuree",
  weight: ["400", "500", "600"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={baiJamjuree.className}>
      <body>
        <QueryClientProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            <div className={`flex h-screen flex-col items-center`}>
              <Header />
              <div
                className="flex w-full flex-1 flex-col items-center overflow-auto"
                style={{
                  scrollbarGutter: "stable",
                  willChange: "scroll-position",
                }}
              >
                <main className="flex w-full flex-1 flex-col">{children}</main>
              </div>
            </div>
            <Toaster />
          </ThemeProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
