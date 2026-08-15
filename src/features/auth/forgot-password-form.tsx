"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  forgotPasswordFormSchema,
  type ForgotPasswordFormData,
} from "@/features/auth/auth-schema";
import { useAuth } from "@/features/auth/auth-context";
import { AuthShell } from "@/features/auth/auth-shell";
import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";

export function ForgotPasswordForm() {
  const router = useRouter();
  const { requestPasswordReset } = useAuth();
  const { playCreate, playError } = useSound();
  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = form.handleSubmit((data) => {
    requestPasswordReset(data.email);
    playCreate();
    toast.success("OTP sent to your email.");
    router.push("/verify-otp");
  }, () => {
    playError();
  });

  return (
    <AuthShell
      title="Forgot password?"
      description="Enter your email and we'll send a one-time code to reset your password."
      footer={
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to sign in
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <Field data-invalid={!!form.formState.errors.email}>
          <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            {...form.register("email")}
          />
          <FieldError errors={[form.formState.errors.email]} />
        </Field>
        <Button type="submit" className="w-full">
          Send reset code
        </Button>
      </form>
    </AuthShell>
  );
}
