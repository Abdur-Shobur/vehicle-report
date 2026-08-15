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
import { DEMO_OTP_CODE } from "@/data/auth-data";
import { Smartphone } from "lucide-react";

export function TwoFactorForm() {
  const router = useRouter();
  const { pendingAuth, verifyTwoFactor } = useAuth();
  const { playCreate, playError } = useSound();
  const form = useForm<OtpFormData>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: { code: "" },
  });

  React.useEffect(() => {
    if (!pendingAuth || pendingAuth.step !== "two-factor") {
      router.replace("/login");
    }
  }, [pendingAuth, router]);

  const onSubmit = form.handleSubmit(async (data) => {
    const result = await verifyTwoFactor(data.code);
    if (!result.success) {
      playError();
      toast.error(result.error ?? "Invalid authentication code.");
      return;
    }

    playCreate();
    toast.success("Two-factor authentication successful.");
    router.push("/dashboard");
  }, () => {
    playError();
  });

  return (
    <AuthShell
      title="Two-factor authentication"
      description={
        pendingAuth?.email
          ? `Enter the 6-digit code from your authenticator app for ${pendingAuth.email}.`
          : "Enter the 6-digit code from your authenticator app."
      }
      footer={
        <Link
          href="/login"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Use a different account
        </Link>
      }
    >
      <div className="mb-6 flex justify-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
          <Smartphone className="size-8" />
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <OtpInputField
          control={form.control}
          errors={form.formState.errors}
          id="two-factor-code"
          description={`Demo 2FA code: ${DEMO_OTP_CODE}`}
        />
        <Button type="submit" className="w-full">
          Verify & sign in
        </Button>
      </form>
    </AuthShell>
  );
}
