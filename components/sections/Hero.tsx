"use client";

import { Ripple } from "@/components/ui/ripple";
import { Emotion, emotions } from "@/constants";
import { motion } from "framer-motion";
import { ArrowLeft, Waves } from "lucide-react";
import { useEffect, useState } from "react";
import { Kufam } from "next/font/google";
import EmotionSlider from "@/components/other/EmotionSlider";
import { Button } from "@/components/ui/button";

const SECOND = Kufam({
  subsets: ["arabic"],
  variable: "--font-secondary",
});

const HeroSection = () => {
  const [emotion, setEmotion] = useState(50);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const currentEmotion = emotions.find(
    (em: Emotion) => Math.abs(emotion - Number(em.value)) < 15 || emotions[2]
  );

  return (
    <section className="relative min-h-[90vh] mt-20 flex flex-col items-center justify-center py-12 px-4">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute w-[500px] h-[500px] rounded-full blur-3xl top-0 -right-20 transition-all duration-700 ease-in-out bg-gradient-to-r ${currentEmotion?.color} to-transparent opacity-60`}
        />

        <div className="absolute w-[400px] h-[400px] rounded-full bg-secondary/10 blur-3xl bottom-0 left-0 animate-pulse delay-700" />

        <div className="absolute inset-0 bg-background/80 backdrop-blur-3xl"></div>
      </div>

      <Ripple className="opacity-70" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative space-y-6 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm border border-primary/20 bg-primary/5 backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
          <Waves className="w-4 h-4 animate-wave text-primary" />
          <span className="relative dark:text-foreground after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-[1px] after:bg-primary/30 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 text-primary">
            روح هو نظام دعم نفسي مدعوم بالذكاء الاصطناعي، يهدف إلى مساعدتك في
            تحسين صحتك النفسية من خلال المحادثات اليومية.
          </span>
        </div>

        <h1
          className={`text-4xl md:text-6xl lg:text-7xl font-bold leading-snug ${SECOND.className}`}
        >
          <span className="inline-block bg-gradient-to-r from-primary via-primary/90 to-secondary bg-clip-text text-transparent [text-shadow:_0_1px_0_rgb(0_0_0_/_20%)] hover:to-primary transition-colors duration-300">
            ابحث عن سلامك
          </span>

          <br />

          <span className="inline-block mt-2 bg-gradient-to-b from-foreground to-foreground/90 bg-clip-text text-transparent">
            النفسي والعقلي
          </span>
        </h1>

        <p className="max-w-[700px] mx-auto text-base md:text-md text-muted-foreground leading-relaxed text-center">
          انضم إلى آلاف المستخدمين الذين وجدوا الراحة والدعم من خلال محادثاتنا
          المدعومة بالذكاء الاصطناعي. ابدأ رحلتك نحو صحة نفسية أفضل اليوم.
        </p>

        {/* Emotion Slider */}

        <motion.div
          className="w-full mx-auto space-y-6 py-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="space-y-8 text-center">
            <p className="text-sm text-muted-foreground/80 font-medium">
              ايا كان ما تشعر به نحن هنا لسماعك ومساعدتك....
            </p>

            <div className="flex justify-between items-center px-2">
              {emotions.map((em: Emotion) => {
                return (
                  <div
                    className={`transition-all duration-500 ease-out cursor-pointer hover:scale-105 ${
                      Math.abs(emotion - Number(em.value)) < 15
                        ? "opacity-100 scale-110 transform-gpu"
                        : "opacity-50 scale-100"
                    }`}
                    onClick={() => setEmotion(Number(em.value))}
                    key={em.value}
                  >
                    <div className="text-2xl transform-gpu">{em.emoji}</div>
                    <div className="text-xs text-muted-foreground mt-1 font-medium">
                      {em.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Slider */}

          <div className="relative px-2">
            <div className="absolute inset-0 -z-10 transition-all duration-500"></div>

            <div className="relative z-10">
              <EmotionSlider
                value={emotion}
                onChange={(v) => setEmotion(v)}
                min={0}
                max={100}
                step={1}
                colorHex={currentEmotion?.colorHex ?? "rgba(16,185,129,0.8)"}
                isRtl={true}
              />
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground animate-pulse">
              انقر على الوجوه التعبيرية أو اسحب الشريط لتحديد حالتك المزاجية
            </p>
          </div>
        </motion.div>

        {/* CTA ACTION */}

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Button
            size="lg"
            className="relative group h-12 px-8 rounded-full bg-gradient-to-l cursor-pointer from-primary via-primary/70 to-secondary shadow-lg hover:shadow-xl hover:shadow-primary/30 shadow-primary/20 text-white font-semibold hover:from-primary/70 hover:to-primary transition-colors duration-500"
          >
            <span className="relative z-10 font-medium flex items-center gap-2">
              ابدأ المحادثة
              <ArrowLeft className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
