import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gatherly",
  description: "Book your slot for the DevEvent", // Fixed typo here
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
    >
      {/* Adding 'font-sans' (or your custom variable) to the body 
          ensures your primary font is applied by default.
      */}
      <body className="min-h-full flex flex-col font-[family-name:var(--font-schibsted-grotesk)]">
        {children}
      </body>
    </html>
  );
}