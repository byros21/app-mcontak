import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Header } from "@/components/layout/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "mContak - Gestión de Clientes y Cartera",
  description: "Sistema de gestión de clientes, cartera y tareas para optimizar tu negocio",
  keywords: ["CRM", "Gestión de Clientes", "Cartera", "Tareas", "Negocio", "mContak"],
  authors: [{ name: "mContak Team" }],
  openGraph: {
    title: "mContak - CRM Dashboard",
    description: "Sistema de gestión de clientes y cartera",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <SidebarProvider>
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] h-screen">
            {/* Sidebar */}
            <div className="hidden border-r bg-muted/40 lg:block">
              <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                  <Link href="/" className="flex items-center gap-2 font-semibold">
                    <img src="/logo.png" alt="mContak" className="h-8 w-auto" />
                    <span className="hidden">mContak</span>
                  </Link>
                </div>
                <div className="flex-1">
                  <SidebarNav />
                </div>
              </div>
            </div>
            
            {/* Main content */}
            <SidebarInset>
              <div className="flex flex-col h-screen">
                <Header />
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
                  {children}
                </main>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
