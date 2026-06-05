"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    projectType: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");

    // Simulate form submission (replace with actual API call)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setFormStatus("success");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (formStatus === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 md:p-10 bg-dark-surface border border-border rounded-lg text-center"
      >
        <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-white mb-2">提交成功</h3>
        <p className="text-sm text-cool-slate">
          我们已收到您的需求，将在 24 小时内与您联系。
        </p>
      </motion.div>
    );
  }

  return (
    <div className="p-8 md:p-10 bg-dark-surface border border-border rounded-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-cool-slate mb-2">
              姓名
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black border border-border rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
              placeholder="你的姓名"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-cool-slate mb-2">
              联系方式
            </label>
            <input
              type="text"
              name="contact"
              required
              value={formData.contact}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black border border-border rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
              placeholder="手机号或微信"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-cool-slate mb-2">
            项目类型
          </label>
          <select
            name="projectType"
            required
            value={formData.projectType}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black border border-border rounded text-sm text-white focus:outline-none focus:border-zinc-500 transition-colors appearance-none"
          >
            <option value="">请选择项目类型</option>
            <option value="miniprogram">小程序开发</option>
            <option value="web">Web 应用开发</option>
            <option value="management">管理系统开发</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-cool-slate mb-2">
            需求描述
          </label>
          <textarea
            name="description"
            rows={4}
            required
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black border border-border rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
            placeholder="简单描述你的项目需求..."
          />
        </div>
        <button
          type="submit"
          disabled={formStatus === "submitting"}
          className="w-full px-8 py-3 text-sm font-semibold text-black bg-white rounded hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formStatus === "submitting" ? "提交中..." : "提交需求"}
        </button>
        {formStatus === "error" && (
          <div className="flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>提交失败，请稍后重试</span>
          </div>
        )}
      </form>
    </div>
  );
}
