import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";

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
  title: "Ayush Dubey | AI Engineer & Creative Developer",
  description: "Portfolio of Ayush Dubey, an AI and Data Science engineer building intelligent products, RAG systems, and thoughtful digital experiences.",
  keywords: ["AI Engineer", "Data Science", "RAG", "LLM", "Creative Developer", "Ayush Dubey"],
  authors: [{ name: "Ayush Dubey" }],
  creator: "Ayush Dubey",
  verification: {
  google: "BKQ9_4JhBrg5O4r1QWGJ9wKQg3U7YoytBkOEIRTrug4",
},
  openGraph: {
    title: "Ayush Dubey | AI Engineer & Creative Developer",
    description: "Intelligent systems and thoughtful digital experiences by Ayush Dubey.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Dubey | AI Engineer & Creative Developer",
    description: "Intelligent systems and thoughtful digital experiences by Ayush Dubey.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#07111b] font-sans text-gray-100 antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
