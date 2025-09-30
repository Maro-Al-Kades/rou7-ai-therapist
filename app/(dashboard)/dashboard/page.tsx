"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";

import { useEffect, useState } from "react";
import DashboardGrid from "./_components/DashboardGrid";

const DashboardRoute = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <Container className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary/60 to-primary text-transparent bg-clip-text">
            لوحة التحكم
          </h1>
          <p className="text-lg">مرحبًا بك في لوحة التحكم الخاصة بك!</p>
          {/* <p className="text-sm text-muted-foreground">
          هذه الصفحة محمية وتتطلب تسجيل الدخول للوصول إليها.
        </p> */}
          <p className="text-muted-foreground ">
            {currentTime.toLocaleDateString("ar-EG", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </motion.div>
      </div>

      {/* Main Grid */}
      <DashboardGrid />
    </Container>
  );
};

export default DashboardRoute;
