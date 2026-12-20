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
  metadataBase: new URL("https://ayushdubey-portfolio.vercel.app"),
  title: "Ayush Dubey | AI Engineer, ML & Research",
  description: "Ayush Dubey is a final-year Artificial Intelligence and Data Science student building LLM, RAG and agentic AI systems and exploring applied research.",
  alternates: { canonical: "/" },
  keywords: ["Ayush Dubey", "AI Engineer", "Machine Learning", "Generative AI", "RAG", "LLM", "AI Research"],
  authors: [{ name: "Ayush Dubey" }],
  creator: "Ayush Dubey",
  verification: {
  google: "BKQ9_4JhBrg5O4r1QWGJ9wKQg3U7YoytBkOEIRTrug4",
},
  openGraph: {
    title: "Ayush Dubey | AI Engineer, ML & Research",
    description: "Final-year AI and Data Science student building intelligent systems with machine learning, LLMs and retrieval.",
    type: "website",
    locale: "en_US",
    url: "https://ayushdubey-portfolio.vercel.app/",
    siteName: "Ayush Dubey Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Dubey | AI Engineer, ML & Research",
    description: "Final-year AI and Data Science student building intelligent systems with machine learning, LLMs and retrieval.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Ayush Dubey",
                url: "https://ayushdubey-portfolio.vercel.app/",
                email: "ayushaids@gmail.com",
                jobTitle: "AI Engineering Student and Research Enthusiast",
                sameAs: [
                  "https://github.com/ayush12dubeypro",
                  "https://www.linkedin.com/in/ayush-dubey-4360ab289",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Ayush Dubey Portfolio",
                url: "https://ayushdubey-portfolio.vercel.app/",
                inLanguage: "en",
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        {children}
      </body>
    </html>
  );
}
