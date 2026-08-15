"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  otpFormSchema,
  resetPasswordFormSchema,
  type OtpFormData,
  type ResetPasswordFormData,
} from "@/features/auth/auth-schema";
import { useAuth } from "@/features/auth/auth-context";
import { AuthShell } from "@/features/auth/auth-shell";
import { OtpInputField } from "@/features/auth/otp-input-field";
import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { DEMO_OTP_CODE } from "@/data/auth-data";
import { ShieldCheck } from "lucide-react";

export function VerifyOtpForm() {
  const router = useRouter();
  const { pendingAuth, verifyOtp, resetPassword } = useAuth();
  const { playCreate, playError, playUpdate } = useSound();
  const [showResetForm, setShowResetForm] = React.useState(false);

  const otpForm = useForm<OtpFormData>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: { code: "" },
  });

  const resetForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  React.useEffect(() => {
    if (!pendingAuth) {
      router.replace("/login");
    }
  }, [pendingAuth, router]);

  React.useEffect(() => {
    if (pendingAuth?.step === "reset-password") {
      setShowResetForm(true);
    }
  }, [pendingAuth?.step]);

  const purpose = pendingAuth?.purpose;
  const email = pendingAuth?.email ?? "your email";

  const onVerifyOtp = otpForm.handleSubmit(async (data) => {
    const result = await verifyOtp(data.code);
    if (!result.success) {
      playError();
      toast.error(result.error ?? "Invalid OTP.");
      return;
    }

    playCreate();

    if (purpose === "reset-password") {
      setShowResetForm(true);
      toast.success("OTP verified. Set your new password.");
      return;
    }

    toast.success("Account verified successfully!");
    router.push("/dashboard");
  }, () => {
    playError();
  });

  const onResetPassword = resetForm.handleSubmit(() => {
    resetPassword(resetForm.getValues("password"));
    playUpdate();
    toast.success("Password updated. You can sign in now.");
    router.push("/login");
  }, () => {
    playError();
  });

  if (showResetForm) {
    return (
      <AuthShell
        title="Set new password"
        description="Choose a strong password for your account."
      >
        <form onSubmit={onResetPassword} className="space-y-5">
          <Field data-invalid={!!resetForm.formState.errors.password}>
            <FieldLabel htmlFor="new-password">New password</FieldLabel>
            <Input
              id="new-password"
              type="password"
              {...resetForm.register("password")}
            />
            <FieldDescription>
              At least 8 characters with one uppercase letter and one number.
            </FieldDescription>
            <FieldError errors={[resetForm.formState.errors.password]} />
          </Field>
          <Field data-invalid={!!resetForm.formState.errors.confirmPassword}>
            <FieldLabel htmlFor="confirm-new-password">
              Confirm password
            </FieldLabel>
            <Input
              id="confirm-new-password"
              type="password"
              {...resetForm.register("confirmPassword")}
            />
            <FieldError errors={[resetForm.formState.errors.confirmPassword]} />
          </Field>
          <Button type="submit" className="w-full">
            Update password
          </Button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="OTP verification"
      description={`Enter the 6-digit code sent to ${email}.`}
      footer={
        <Link
          href="/login"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Back to sign in
        </Link>
      }
    >
      <div className="mb-6 flex justify-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
          <ShieldCheck className="size-8" />
        </div>
      </div>

      <form onSubmit={onVerifyOtp} className="space-y-6">
        <OtpInputField
          control={otpForm.control}
          errors={otpForm.formState.errors}
          description={`Demo OTP code: ${DEMO_OTP_CODE}`}
        />
        <Button type="submit" className="w-full">
          Verify code
        </Button>
      </form>
    </AuthShell>
  );
}
