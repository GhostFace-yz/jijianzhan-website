import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "极简栈技术工作室 — 用代码构建你的下一个产品",
  description: "极简栈技术工作室，为个人与创业者提供高品质的软件定制开发服务。小程序、Web应用、管理系统一站式解决方案。",
  keywords: ["小程序开发", "Web应用开发", "管理系统开发", "软件外包", "极简栈"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={cn("h-full", "antialiased", inter.variable, "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-hidden">{children}</body>
    </html>
  );
}
