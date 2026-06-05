"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import SectionLabel from "@/app/components/SectionLabel";
import ContactForm from "@/app/components/ContactForm";
import Footer from "@/app/sections/Footer";
import siteData from "@/data/site.json";

const contactMethods = [
  {
    icon: <Mail className="w-5 h-5 text-cool-slate" />,
    label: "邮箱",
    value: siteData.email,
  },
  {
    icon: <MessageCircle className="w-5 h-5 text-cool-slate" />,
    label: "微信",
    value: siteData.wechat,
  },
  {
    icon: <Phone className="w-5 h-5 text-cool-slate" />,
    label: "电话",
    value: siteData.phone,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="snap-start min-h-screen flex flex-col bg-deep-black">
      <div className="flex-1 h-[90%] flex items-center py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel text="联系我们" />
              <h2 className="text-3xl md:text-[36px] font-normal text-white mb-6 leading-none tracking-[-0.03em]">
                开始你的下一个项目
              </h2>
              <p className="text-base text-cool-slate leading-relaxed mb-10">
                无论是初步想法还是详细需求，我们都乐意倾听。填写表单或通过以下方式直接联系我们，通常在 24 小时内回复。
              </p>

              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={method.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded bg-dark-surface border border-border shrink-0">
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white mb-1">{method.label}</p>
                      <p className="text-sm text-cool-slate">{method.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
