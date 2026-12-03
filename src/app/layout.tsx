import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SidebarProvider } from '@/components/providers/SidebarProvider';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { inter, ibmPlexMono, vt323 } from './fonts';

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FF3B30",
};

export const metadata: Metadata = {
  title: "Reciptor - AI-Powered Receipt and Warranty Management",
  description: "Organize and track all your receipts and warranties in one place with Reciptor's AI-powered platform. Never miss a warranty claim again!",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable} ${vt323.variable}`}>
      <head>
        <link rel="icon" href="/logo.svg" />
      </head>
      <body className={inter.className}>
        <QueryProvider>
          <SidebarProvider>
            {children}
          </SidebarProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
