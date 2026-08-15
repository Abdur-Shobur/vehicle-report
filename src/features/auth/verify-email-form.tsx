"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  otpFormSchema,
  type OtpFormData,
} from "@/features/auth/auth-schema";
import { useAuth } from "@/features/auth/auth-context";
import { AuthShell } from "@/features/auth/auth-shell";
import { OtpInputField } from "@/features/auth/otp-input-field";
import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import { DEMO_EMAIL_CODE } from "@/data/auth-data";
import { Mail } from "lucide-react";

export function VerifyEmailForm() {
  const router = useRouter();
  const { pendingAuth, verifyEmail, resendVerification } = useAuth();
  const { playCreate, playError } = useSound();
  const form = useForm<OtpFormData>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: { code: "" },
  });

  const email = pendingAuth?.email ?? "your email";

  React.useEffect(() => {
    if (!pendingAuth) {
      router.replace("/register");
    }
  }, [pendingAuth, router]);

  const onSubmit = form.handleSubmit((data) => {
    const result = verifyEmail(data.code);
    if (!result.success) {
      playError();
      toast.error(result.error ?? "Verification failed.");
      return;
    }

    playCreate();
    toast.success("Email verified. Enter the OTP to finish.");
    router.push("/verify-otp");
  }, () => {
    playError();
  });

  const handleResend = () => {
    resendVerification();
    toast.success("Verification code resent.");
  };

  return (
    <AuthShell
      title="Verify your email"
      description={`We sent a verification code to ${email}. Enter it below to continue.`}
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Wrong email?{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Go back
          </Link>
        </p>
      }
    >
      <div className="mb-6 flex justify-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Mail className="size-8" />
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <OtpInputField
          control={form.control}
          errors={form.formState.errors}
          id="email-code"
          description={`Demo email verification code: ${DEMO_EMAIL_CODE}`}
        />
        <Button type="submit" className="w-full">
          Verify email
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={handleResend}
        >
          Resend code
        </Button>
      </form>
    </AuthShell>
  );
}
