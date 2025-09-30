"use client";

import Link from "next/link";
import { Button } from "../ui/button";

interface SignUpButtonProps {
  className?: string;
}

const SignUpButton = ({ className }: SignUpButtonProps) => {
  return (
    <Button asChild variant={`secondary`} className={className}>
      <Link href={`/auth/register`}> حساب جديد</Link>
    </Button>
  );
};

export default SignUpButton;
