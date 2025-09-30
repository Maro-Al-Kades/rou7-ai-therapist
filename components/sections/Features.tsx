"use client";

import { features } from "@/constants";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "../ui/card";

const FeaturesSection = () => {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">
            <span className="bg-gradient-to-l from-primary/60 to-primary bg-clip-text text-transparent">
              كيف يمكن لروح مساعدتك؟
            </span>
          </h2>

          <p className="text-foreground/80 max-w-2xl mx-auto font-medium text-md">
            روح هو رفيقك الشخصي المدعوم بالذكاء الاصطناعي، المصمم لمساعدتك في
            تحسين صحتك النفسية من خلال المحادثات اليومية والدعم المخصص.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: feature.delay, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="group relative overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-500 bg-card/30 dark:bg-card/60 backdrop-blur-sm h-[220px]">
                {/* Overlay Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-bl ${feature.color} to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 dark:bg-primary/20 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors duration-300">
                        <feature.icon
                          strokeWidth={1.3}
                          className="w-5 h-5 text-primary dark:text-primary/90"
                        />
                      </div>
                      <h3 className="font-semibold text-foreground dark:text-foreground/90">
                        {feature.title}
                      </h3>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <p className="text-sm text-foreground/70 dark:text-foreground/60 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </div>

                {/* Hover underline */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-l from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
