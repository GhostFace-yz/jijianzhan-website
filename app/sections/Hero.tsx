"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import HomeBg from "@/app/components/homebg";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative snap-start min-h-screen flex items-center justify-center overflow-hidden bg-runway-black"
    >
      {/* HomeBg Canvas Background */}
      <HomeBg />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs font-medium uppercase tracking-[0.35px] text-cool-slate mb-6"
        >
          极简栈技术工作室
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-[48px] font-normal text-white mb-6 max-w-4xl mx-auto leading-none tracking-[-0.05em]"
        >
          用代码，构建你的下一个产品
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-base md:text-lg text-cool-slate max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          小程序 · Web应用 · 管理系统
          <br className="md:hidden" /> 我们为个人与创业者提供高品质的软件定制开发服务
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white bg-transparent border border-white/20 rounded hover:bg-white hover:text-black transition-colors duration-300"
          >
            开始合作
          </a>
          <a
            href="#cases"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white bg-transparent rounded hover:text-cool-slate transition-colors duration-300"
          >
            查看案例
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cool-slate z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
