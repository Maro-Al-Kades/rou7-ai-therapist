"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AnimatePresence, motion } from "framer-motion";
import { Wind } from "lucide-react";
import { useState, useEffect } from "react";

const BreathingGame = () => {
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [progress, setProgress] = useState(0);
  const [round, setRound] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const TOTAL_ROUNDS = 5;

  useEffect(() => {
    if (isCompleted || isPaused) return;

    let timer: NodeJS.Timeout;

    if (phase === "inhale") {
      timer = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(timer);
            setPhase("hold");
            return 0;
          }
          return p + 2; // 5s تقريبًا
        });
      }, 100);
    } else if (phase === "hold") {
      timer = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(timer);
            setPhase("exhale");
            return 0;
          }
          return p + 5; // أسرع شوية (2s تقريبًا)
        });
      }, 100);
    } else if (phase === "exhale") {
      timer = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(timer);
            if (round >= TOTAL_ROUNDS) {
              setIsCompleted(true);
            } else {
              setRound((r) => r + 1);
              setPhase("inhale");
            }
            return 0;
          }
          return p + 2; // 5s تقريبًا
        });
      }, 100);
    }

    return () => clearInterval(timer);
  }, [phase, isPaused, isCompleted, round]);

  return (
    <div className="flex flex-col items-center justify-center h-[400px] space-y-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="relative w-32 h-32 mx-auto">
            <motion.div
              animate={{
                scale: phase === "inhale" ? 1.5 : phase === "hold" ? 1 : 1.2,
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="absolute inset-0 bg-primary/10 rounded-full"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <Wind className="w-8 h-8 text-primary" />
            </div>
          </div>

          <h3 className="text-2xl font-semibold">
            {phase === "inhale"
              ? "شهيق"
              : phase === "hold"
              ? "حبس النفس"
              : "زفير"}
          </h3>
        </motion.div>
      </AnimatePresence>

      <div className="w-64">
        <Progress value={progress} className="h-2" />
      </div>

      <div className="space-y-2 text-center">
        <div className="text-sm text-muted-foreground">
          المرحلة {round} من {TOTAL_ROUNDS}
        </div>

        <Button
          variant={`ghost`}
          size={`sm`}
          onClick={() => setIsPaused(!isPaused)}
        >
          {isPaused ? "استمرار" : "إيقاف مؤقت"}
        </Button>
      </div>
    </div>
  );
};

export default BreathingGame;
