"use client";

import { useRef, ReactNode } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

// 注意：useGSAP 不是 GSAP 插件，不需要 registerPlugin
gsap.registerPlugin(Observer, ScrollToPlugin);

export default function ScrollSnap({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  // 用 ref 存储可变状态，避免闭包陷阱和 Strict Mode 重复问题
  const stateRef = useRef({
    current: 0,
    animating: false,
    lastGoTo: 0,
  });

  useGSAP(
    () => {
      const main = mainRef.current;
      if (!main) return;

      const sections = Array.from(
        main.querySelectorAll<HTMLElement>(":scope > section")
      );
      if (sections.length < 2) return;

      const state = stateRef.current;

      const goTo = (targetIndex: number) => {
        const now = Date.now();
        // 增加冷却时间到 1200ms，过滤掉触摸板的连续事件
        if (state.animating || now - state.lastGoTo < 1200) return;

        const next = Math.max(0, Math.min(targetIndex, sections.length - 1));
        if (next === state.current) return;

        state.animating = true;
        state.lastGoTo = now;
        state.current = next;

        gsap.to(main, {
          y: -sections[next].offsetTop,
          duration: 0.8,
          ease: "power3.inOut",
          onComplete: () => {
            state.animating = false;
          },
        });
      };

      // 创建 Observer，限制只监听 wheel 和 touch
      const observer = Observer.create({
        target: main,
        type: "wheel,touch",
        preventDefault: true,
        tolerance: 50,
        onDown: () => goTo(state.current + 1),
        onUp: () => goTo(state.current - 1),
      });

      // 处理导航栏锚点点击，同步到 ScrollSnap
      const handleNavClick = (e: Event) => {
        const href = (e as CustomEvent).detail as string;
        const targetId = href.replace("#", "");
        const index = sections.findIndex((s) => s.id === targetId);
        if (index !== -1) goTo(index);
      };
      window.addEventListener("navigate-to-section", handleNavClick);

      // 关键：返回清理函数，在组件卸载或 effect 重新执行时销毁 Observer
      return () => {
        observer.kill();
        window.removeEventListener("navigate-to-section", handleNavClick);
      };
    },
    { scope: mainRef }
  );

  return (
    <main
      ref={mainRef}
      className="flex-1 overflow-hidden h-0 relative touch-none"
    >
      {children}
    </main>
  );
}