import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { cn } from "@/lib/utils";
import SiteNavbar from "@/components/SiteNavbar";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body className="bg-[#0a0a0a]">
          <Toaster richColors></Toaster>
          <ThemeProvider>
            <SiteNavbar></SiteNavbar>
          {children}
          </ThemeProvider>
      </body>
    </html>
  )
}
