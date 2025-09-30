"use client";

import { Activity, Menu, X } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "../shared/ThemeToggle";
import SignInButton from "../auth/SignInButton";
import { useState } from "react";
import { Button } from "../ui/button";
import SignUpButton from "../auth/SignUpButton";

const Header = () => {
  const navItems = [
    { href: "/", label: "الرئيسية" },
    { href: "/chat", label: "الدردشة" },
    { href: "/about", label: "حول" },
    { href: "/contact-us", label: "تواصل معنا" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full fixed top-0 z-50">
      <div
        className="w-full bg-background/30 dark:bg-background/30"
        style={{
          WebkitBackdropFilter: "blur(12px)", // Safari
          backdropFilter: "blur(12px)", // باقي المتصفحات
        }}
      >
        <header className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-primary/20">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className="flex items-center justify-center space-x-2 transition-opacity opacity-90 hover:opacity-100"
            >
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-primary/60 to-primary text-transparent bg-clip-text">
                  روح
                </span>
              </div>

              <Activity className="h-7 w-7 text-primary" />
            </Link>

            {/* NavItems */}
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <SignInButton />
              <SignUpButton />

              <Button
                className="md:hidden cursor-pointer"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                variant={`ghost`}
                size={`icon`}
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </header>

        {isMenuOpen && (
          <div className="md:hidden border-t border-primary/20">
            <nav className="flex flex-col space-y-1 py-4">
              {navItems.map((item) => {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/5  transition-colors relative group duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
