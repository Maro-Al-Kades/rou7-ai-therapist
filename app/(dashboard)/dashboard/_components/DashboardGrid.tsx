"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Heart, Smile, Sparkles } from "lucide-react";
import { format, set } from "date-fns";
import { ar } from "date-fns/locale";

import { wellnessStats } from "@/constants";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import AnxityGames from "./games/anxity-games";
import MoodForm from "@/components/mood/mood-form";

const DashboardGrid = () => {
  const [showMoodModal, setShowMoodModal] = useState(false);
  const [isSavingMood, setIsSavingMood] = useState(false);

  const handleMoodSubmit = async (data: { moodScore: number }) => {
    setIsSavingMood(true);

    try {
      setShowMoodModal(false);
    } catch (error) {
      console.error("Error saving mood:", error);
    } finally {
      setIsSavingMood(false);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {/* Quick Actions card */}
          <Card className="border-primary/10 relative overflow-hidden group">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-bl from-primary/5 via-primary/10 to-transparent pointer-events-none" />

            {/* Content */}
            <CardContent className="p-6 relative z-10 space-y-6">
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">نظرة سريعة</h3>
                  <p className="text-muted-foreground">
                    ابدأ محادثة جديدة أو استعرض المحادثات السابقة.
                  </p>
                </div>
              </div>

              {/* Main button */}
              <Button
                className={cn(
                  "w-full justify-start items-center gap-3 p-6 h-auto group/button",
                  "bg-gradient-to-l from-primary/50 to-primary hover:from-primary hover:to-primary",
                  "transition-all duration-500 group-hover:translate-y-[-2px] text-lg"
                )}
                onClick={() => {}}
              >
                <div className="w-10 h-10 rounded-full bg-primary/50 shadow-xl shadow-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div className="flex flex-col items-start">
                  <span>ابدأ محادثة جديدة</span>
                  <span className="text-muted-foreground text-sm">
                    انقر لبدء محادثة مع المساعد الافتراضي.
                  </span>
                </div>
              </Button>

              {/* Grid of small actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className={cn(
                    "flex flex-col h-[120px] px-4 py-3 group/mood hover:border-primary/50",
                    "justify-center items-center text-center",
                    "transition-all duration-300 group-hover:translate-y-[-2px]"
                  )}
                >
                  <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center mb-2">
                    <Heart className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">تتبع مزاجك</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      كيف تشعر اليوم؟
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className={cn(
                    "flex flex-col h-[120px] px-4 py-3 group/mood hover:border-primary/50",
                    "justify-center items-center text-center",
                    "transition-all duration-300 group-hover:translate-y-[-2px]"
                  )}
                  onClick={() => setShowMoodModal(true)}
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-2">
                    <Smile className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">حسّن يومك</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      جرب تمرين أو نصيحة سريعة.
                    </div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Today's overview card */}
          <Card className="border-primary/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>تحليلات اليوم</CardTitle>

                <CardDescription>
                  نظرة عامة سريعة على نشاطك اليومي{" "}
                  <span className="font-semibold text-primary">
                    {format(new Date(), "d MMM", { locale: ar })}
                  </span>
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {wellnessStats.map((stat) => {
                  return (
                    <div
                      className={cn(
                        "p-4 rounded-lg transition-all duration-200 hover:scale-[1.02]",
                        stat.bgColor
                      )}
                      key={stat.title}
                    >
                      <div className="flex items-center gap-2">
                        <stat.icon className={cn("w-5 h-5", stat.color)} />

                        <p className="text-sm font-medium">{stat.title}</p>
                      </div>

                      <p className="text-2xl font-bold mt-2">{stat.value}</p>

                      <p className="text-sm text-muted-foreground mt-1">
                        {stat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content grid for games */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <AnxityGames />
          </div>
        </div>
      </div>

      <Dialog open={showMoodModal} onOpenChange={setShowMoodModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>كيف تشعر ؟</DialogTitle>

            <DialogDescription>
              قم بتحريك المؤشر لاختيار مزاجك الحالي.
            </DialogDescription>
          </DialogHeader>

          {/* Mood Form */}
          <MoodForm />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DashboardGrid;
