"use client";

import { motion, AnimatePresence } from "framer-motion";
import casesData from "@/data/cases.json";

interface CaseMarqueeProps {
  activeIndex: number;
}

export default function CaseMarquee({ activeIndex }: CaseMarqueeProps) {
  const caseItem = casesData[activeIndex];

  return (
    <div className="relative flex flex-col justify-center min-h-[400px] lg:min-h-[500px]">
      {/* Index counter */}
      <div className="flex items-center gap-3 mb-10">
        <span className="text-white text-2xl font-light tabular-nums tracking-tight">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <div className="w-10 h-[1px] bg-charcoal" />
        <span className="text-cool-slate text-sm font-light tabular-nums">
          {String(casesData.length).padStart(2, "0")}
        </span>
      </div>

      {/* Animated content */}
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={caseItem.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.35px] text-cool-slate">
                  {caseItem.type}
                </span>
                <span className="w-1 h-1 rounded-full bg-charcoal" />
                <span className="text-xs font-medium uppercase tracking-[0.35px] text-cool-slate">
                  {caseItem.year}
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl lg:text-[46px] font-normal text-white leading-tight tracking-[-0.03em]">
                {caseItem.title}
              </h3>
            </div>

            <p className="text-mid-slate text-base md:text-lg leading-relaxed max-w-lg">
              {caseItem.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="mt-10 flex items-center gap-2.5">
        {casesData.map((_, i) => (
          <motion.div
            key={i}
            className={`h-1.5 rounded-full ${
              i === activeIndex ? "bg-white" : "bg-charcoal"
            }`}
            animate={{
              width: i === activeIndex ? 28 : 6,
              opacity: i === activeIndex ? 1 : 0.5,
            }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          />
        ))}
      </div>
    </div>
  );
}
