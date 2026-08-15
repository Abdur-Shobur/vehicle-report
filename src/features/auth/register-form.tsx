"use client";

import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/auth-context";
import {
  registerFormSchema,
  type RegisterFormData,
} from "@/features/auth/auth-schema";
import { AuthShell } from "@/features/auth/auth-shell";
import { SocialLoginButtons } from "@/features/auth/social-login-buttons";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function RegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const { playCreate, playError } = useSound();
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    const result = registerUser(data.name, data.email);
    if (!result.success) {
      playError();
      toast.error(result.error ?? "Registration failed.");
      return;
    }

    playCreate();
    toast.success("Verify your email to activate your account.");
    router.push("/verify-email");
  }, () => {
    playError();
  });

  return (
    <AuthShell
      title="Create your account"
      description="Start your free DB workspace in minutes."
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <SocialLoginButtons onContinue={() => router.push("/verify-email")} />

        <Field data-invalid={!!form.formState.errors.name}>
          <FieldLabel htmlFor="register-name">Full name</FieldLabel>
          <Input id="register-name" {...form.register("name")} />
          <FieldError errors={[form.formState.errors.name]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.email}>
          <FieldLabel htmlFor="register-email">Work email</FieldLabel>
          <Input id="register-email" type="email" {...form.register("email")} />
          <FieldError errors={[form.formState.errors.email]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.password}>
          <FieldLabel htmlFor="register-password">Password</FieldLabel>
          <Input
            id="register-password"
            type="password"
            {...form.register("password")}
          />
          <FieldDescription>
            At least 8 characters with one uppercase letter and one number.
          </FieldDescription>
          <FieldError errors={[form.formState.errors.password]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.confirmPassword}>
          <FieldLabel htmlFor="register-confirm">Confirm password</FieldLabel>
          <Input
            id="register-confirm"
            type="password"
            {...form.register("confirmPassword")}
          />
          <FieldError errors={[form.formState.errors.confirmPassword]} />
        </Field>

        <div className="flex items-start gap-2">
          <Checkbox
            id="accept-terms"
            checked={form.watch("acceptTerms")}
            onCheckedChange={(checked) =>
              form.setValue("acceptTerms", checked === true)
            }
          />
          <label htmlFor="accept-terms" className="text-sm leading-6">
            I agree to the Terms of Service and Privacy Policy.
          </label>
        </div>
        <FieldError errors={[form.formState.errors.acceptTerms]} />

        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
    </AuthShell>
  );
}
