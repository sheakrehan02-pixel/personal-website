import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import AudioPlayer from "@/components/AudioPlayer";
import ScrollProgressIndicator from "@/components/ScrollProgressIndicator";
import { ClickSoundProvider } from "@/components/ClickSoundProvider";
import GlobalClickHandler from "@/components/GlobalClickHandler";
import ResumeViewer from "@/components/ResumeViewer";
import AnimatedBackground from "@/components/AnimatedBackground";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#1A1A1A",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  fallback: ['monospace'],
});

export const metadata: Metadata = {
  title: "Rehan Sheak | Precision in Motion",
  description: "Aspiring physician, researcher, and innovator — driven by translating rigorous science into real-world medical impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`} suppressHydrationWarning>
      <body className="cursor-none min-h-screen antialiased touch-manipulation">
        <ClickSoundProvider>
          <GlobalClickHandler />
          <CustomCursor />
          <AnimatedBackground />
          <AudioPlayer />
          <ResumeViewer />
          <ScrollProgressIndicator />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ClickSoundProvider>
      </body>
    </html>
  );
}
