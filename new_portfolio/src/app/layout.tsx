import type { Metadata } from "next";
import { Manrope, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import DocPageNavigation from "./components/DocPageNavigation";
import PageTransition from "./components/PageTransition";
import ResumeModal from "./components/ResumeModal";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Aditya | Backend Engineer and Developer",
  description: "Building intelligent and aesthetic experiences with code.",
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <Navbar />
        
        <main className="main-content">
          <PageTransition>{children}</PageTransition>
          <DocPageNavigation />
        </main>
        
        <footer className="site-footer">
          <div className="footer-inner">
            <p className="footer-copy">
              Aditya@2026 <a href="mailto:adityakatyal45678@gmail.com">adityakatyal45678@gmail.com</a>. All rights reserved.
            </p>
          </div>
        </footer>

        <ResumeModal />
      </body>
    </html>
  );
}
