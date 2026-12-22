"use client"

import "./styles/globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { ThemeProvider } from "next-themes"
import { LanguageProvider } from "./context/LanguageContext"
import Head from "./head"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <Head />
      <body className="dark:bg-gray-900">
        <ThemeProvider enableSystem={true} attribute="class">
          <LanguageProvider>
            <Navbar />
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
