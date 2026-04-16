import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Image Studio - Generate Stunning Images",
  description: "Create beautiful AI-generated images with our advanced image generation platform.",
  keywords: ["AI", "Image Generation", "Artificial Intelligence", "AI Art", "Image Synthesis"],
  authors: [{ name: "AI Image Studio" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AI Image Studio",
    description: "Create stunning AI-generated images with advanced technology",
    url: "https://chat.z.ai",
    siteName: "AI Image Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Image Studio",
    description: "Create stunning AI-generated images",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <SonnerToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
