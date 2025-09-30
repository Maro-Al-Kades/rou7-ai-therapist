"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { GridBeams } from "@/components/ui/grid-beams";
import { Input } from "@/components/ui/input";
import { Lock, Mail } from "lucide-react";
import Link from "next/link";

import { useState } from "react";

const LoginRoute = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <GridBeams className="min-h-screen w-full flex items-center justify-center bg-gradient-to-bl from-primary/10 via-background to-secondary/30">
      <Container className="flex flex-col items-center justify-center w-full">
        <Card className="md:min-w-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-primary/10 bg-card/30 backdrop-blur-2xl mt-12">
          <div className="mb-6 text-center w-full flex flex-col gap-2">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-l from-primary to-primary/80 bg-clip-text text-transparent mb-1">
              تسجيل الدخول
            </h1>

            <p className="text-sm text-muted-foreground font-medium">
              مرحبًا بك مرة أخرى! الرجاء تسجيل الدخول للمتابعة.
            </p>
          </div>

          {/* Form Component */}

          <form className="space-y-6">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="email">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold mb-1"
                  >
                    الايميل
                  </label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                    <Input
                      id="email"
                      type="email"
                      placeholder="البريد الإلكتروني"
                      className="pr-12 py-2 text-sm rounded-xl bg-card bg-opacity-80 border border-primary focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder:text-muted-foreground"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="password">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold mb-1"
                  >
                    كلمة السر
                  </label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                    <Input
                      id="password"
                      type="password"
                      placeholder="********"
                      className="pr-12 py-2 text-sm rounded-xl bg-card bg-opacity-80 border border-primary focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder:text-muted-foreground"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <Button
              className="w-full py-2 text-base rounded-xl font-bold bg-gradient-to-l from-primary to-primary/60 shadow-md hover:from-primary/60 hover:to-primary transition-colors duration-300"
              size="lg"
              type="button"
            >
              تسجيل الدخول
            </Button>

            <div className="flex items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">ليس لديك حساب ؟</span>

              <Link
                href={`/register`}
                className="text-primary font-semibold hover:underline transition-all duration-300"
              >
                انشاء حساب جديد
              </Link>
            </div>
          </form>
        </Card>
      </Container>
    </GridBeams>
  );
};

export default LoginRoute;
