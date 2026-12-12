import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "0 号基地 · BaseZero — 现实探索者与少年创造者基地",
  description:
    "别只做虚拟世界的玩家，来做现实世界的创造者。记录军事策略、棋盘对决、动手创造、户外运动与英语西方神话冒险。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0F172A] text-slate-100 selection:bg-[#FF6B00]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
