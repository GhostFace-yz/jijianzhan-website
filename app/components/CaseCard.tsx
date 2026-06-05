"use client";

import { motion } from "framer-motion";
import { Case } from "@/app/types";

interface CaseCardProps {
  caseItem: Case;
  featured?: boolean;
  index?: number;
}

export default function CaseCard({ caseItem, featured = false, index = 0 }: CaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`group ${featured ? "md:col-span-2 lg:col-span-2" : ""}`}
    >
      <div
        className={`relative bg-dark-surface border border-border rounded-lg overflow-hidden mb-4 ${
          featured ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={caseItem.image}
          alt={caseItem.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xs font-medium uppercase tracking-[0.35px] text-cool-slate">
          {caseItem.type}
        </span>
        <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
        <span className="text-xs text-muted-gray">{caseItem.year}</span>
      </div>
      <h3
        className={`font-medium text-white mb-2 ${
          featured ? "text-xl md:text-2xl" : "text-lg"
        }`}
      >
        {caseItem.title}
      </h3>
      <p className="text-sm text-cool-slate leading-relaxed max-w-xl">
        {caseItem.description}
      </p>
    </motion.div>
  );
}
