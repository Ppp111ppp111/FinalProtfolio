import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pradip Giri — Backend Engineer & Agentic AI Developer",
  description:
    "Backend Engineer, Agentic AI Developer, and MERN Stack Developer. Building scalable systems, AI agents, MCP servers, and production-ready applications.",
  keywords: [
    "Pradip Giri",
    "Backend Engineer",
    "Agentic AI",
    "LangChain",
    "LangGraph",
    "Node.js",
    "MCP Server",
    "RAG",
    "Software Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Pradip Giri" }],
  creator: "Pradip Giri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pradigiri.dev",
    title: "Pradip Giri — Backend Engineer & Agentic AI Developer",
    description:
      "Building scalable backend systems, AI agents, MCP servers, and production-ready web applications.",
    siteName: "Pradip Giri Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pradip Giri Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pradip Giri — Backend Engineer & Agentic AI Developer",
    description:
      "Building scalable backend systems, AI agents, MCP servers, and production-ready web applications.",
    creator: "@pradigiri",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="canonical" href="https://pradigiri.dev" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-black text-white antialiased`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
