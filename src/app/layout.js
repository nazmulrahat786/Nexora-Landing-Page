import { Geist, Geist_Mono } from "next/font/google";
import AuthProvider from "@/components/AuthProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nexora — Build Better. Launch Faster.",
  description:
    "Nexora is a modern workspace designed to help teams plan, collaborate, and grow faster.",
  keywords: ["Nexora", "productivity", "team collaboration", "project management"],
  openGraph: {
    title: "Nexora — Build Better. Launch Faster.",
    description:
      "A modern all-in-one workspace for planning, collaboration, and growth.",
    type: "website",
    locale: "en_US",
    siteName: "Nexora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora — Build Better. Launch Faster.",
    description:
      "A modern all-in-one workspace for planning, collaboration, and growth.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
