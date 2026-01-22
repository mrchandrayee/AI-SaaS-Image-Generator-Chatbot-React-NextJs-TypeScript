import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import TopNav from "@/components/nav/top-nav";
import { ClerkProvider } from "@clerk/nextjs";
import { ImageProvider } from "@/context/image";
import { ThemeProvider } from "@/context/theme";
import PaypalProvider from "@/context/paypal";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AI Image Generator",
  description:
    "Generate images with AI for free, Buy credits to generate more images",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isClerkEnabled = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY !== 'your_clerk_publishable_key';

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {isClerkEnabled ? (
            <ClerkProvider>
              <ImageProvider>
                <PaypalProvider>
                  <TopNav />
                  {children}
                </PaypalProvider>
              </ImageProvider>
            </ClerkProvider>
          ) : (
            <ImageProvider>
              <PaypalProvider>
                <TopNav />
                {children}
              </PaypalProvider>
            </ImageProvider>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
