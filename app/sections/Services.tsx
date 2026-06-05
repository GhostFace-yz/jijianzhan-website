"use client";

import { motion } from "framer-motion";
import { Smartphone, Globe, LayoutDashboard } from "lucide-react";
import SectionLabel from "@/app/components/SectionLabel";
import servicesData from "@/data/services.json";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-6 h-6 text-white" />,
  Globe: <Globe className="w-6 h-6 text-white" />,
  LayoutDashboard: <LayoutDashboard className="w-6 h-6 text-white" />,
};

export default function Services() {
  return (
    <section id="services" className="snap-start min-h-screen flex items-center py-24 md:py-32 bg-runway-black">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <SectionLabel text="服务范围" />
          <h2 className="text-3xl md:text-[40px] font-normal text-white leading-none tracking-[-0.03em]">
            我们能为你做什么
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="group p-8 md:p-10 bg-dark-surface border border-border rounded-lg hover:border-zinc-700 transition-colors duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded bg-zinc-800 mb-6">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-medium text-white mb-3">{service.title}</h3>
              <p className="text-sm text-cool-slate leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-zinc-800 text-muted-gray rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
