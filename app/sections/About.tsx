"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import SectionLabel from "@/app/components/SectionLabel";
import siteData from "@/data/site.json";

const teamMembers = [
  { role: "创始人 / 全栈工程师", desc: "10年开发经验，曾任职一线互联网公司" },
  { role: "前端工程师", desc: "专注 React/Vue 生态，追求极致交互体验" },
  { role: "后端工程师", desc: "Node.js 专家，擅长高并发系统架构" },
  { role: "产品经理", desc: "从用户视角出发，把控产品每一个细节" },
];

export default function About() {
  return (
    <section id="about" className="snap-start min-h-screen flex items-center py-24 md:py-32 bg-runway-black">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel text="关于我们" />
            <h2 className="text-3xl md:text-[36px] font-normal text-white mb-6 leading-none tracking-[-0.03em]">
              小而精的团队
              <br />
              专注每一次交付
            </h2>
            <p className="text-base text-cool-slate leading-relaxed mb-6">
              极简栈技术工作室成立于 2023 年，我们相信优秀的软件不需要庞大的团队，而需要清晰的思路和精湛的执行。每一个项目，我们都以「如果这是我自己的产品」为标准来对待。
            </p>
            <p className="text-base text-cool-slate leading-relaxed mb-8">
              从需求沟通到设计开发，从测试上线到后期维护，我们提供全生命周期的技术服务。不追求项目数量，只追求每一次交付的品质。
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <p className="text-2xl md:text-3xl text-white mb-1 leading-none tracking-[-0.03em]">
                  {siteData.stats.projects}
                </p>
                <p className="text-xs text-cool-slate uppercase tracking-wide">交付项目</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-2xl md:text-3xl text-white mb-1 leading-none tracking-[-0.03em]">
                  {siteData.stats.satisfaction}
                </p>
                <p className="text-xs text-cool-slate uppercase tracking-wide">客户满意度</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-2xl md:text-3xl text-white mb-1 leading-none tracking-[-0.03em]">
                  {siteData.stats.delivery}
                </p>
                <p className="text-xs text-cool-slate uppercase tracking-wide">平均交付周期</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Team placeholder */}
          <div className="grid grid-cols-2 gap-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-dark-surface border border-border rounded-lg text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-zinc-800 flex items-center justify-center">
                  <User className="w-8 h-8 text-zinc-500" />
                </div>
                <p className="text-sm font-medium text-white mb-1">{member.role}</p>
                <p className="text-xs text-cool-slate">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
