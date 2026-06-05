"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionLabel from "@/app/components/SectionLabel";
import CaseMarquee from "@/app/components/CaseMarquee";
import CardSwap, { Card } from "@/components/CardSwap";
import casesData from "@/data/cases.json";

export default function Cases() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: "100px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cases"
      className="snap-start min-h-screen flex items-center py-24 md:py-32 bg-deep-black"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 w-full">
        {isVisible ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Left: Marquee Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <CaseMarquee activeIndex={activeIndex} />
            </motion.div>

            {/* Right: CardSwap Images */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative h-[420px] md:h-[520px] lg:h-[580px] w-full"
            >
              <CardSwap
                width={580}
                height={440}
                cardDistance={50}
                verticalDistance={60}
                delay={5000}
                pauseOnHover={true}
                skewAmount={5}
                easing="elastic"
                onCardChange={setActiveIndex}
              >
                {casesData.map((caseItem) => (
                  <Card
                    key={caseItem.id}
                    customClass="overflow-hidden cursor-pointer"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={caseItem.image}
                        alt={caseItem.title}
                        fill
                        className="object-fill"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </motion.div>
          </motion.div>
        ) : (
          <div className="h-[420px] md:h-[520px] lg:h-[580px]" />
        )}
      </div>
    </section>
  );
}
