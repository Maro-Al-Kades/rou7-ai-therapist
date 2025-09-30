"use client";

import Link from "next/link";
import { Button } from "../ui/button";

interface SignInButtonProps {
  className?: string;
}

const SignInButton = ({ className }: SignInButtonProps) => {
  return (
    <Button asChild variant={`default`} className={className}>
      <Link href={`/auth/login`}>تسجيل الدخول</Link>
    </Button>
  );
};

export default SignInButton;
