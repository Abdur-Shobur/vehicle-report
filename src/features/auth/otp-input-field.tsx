"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";
import type { OtpFormData } from "@/features/auth/auth-schema";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface OtpInputFieldProps {
  control: Control<OtpFormData>;
  errors: FieldErrors<OtpFormData>;
  id?: string;
  description?: string;
}

export function OtpInputField({
  control,
  errors,
  id = "otp",
  description = "Enter the 6-digit code. Demo code: 123456",
}: OtpInputFieldProps) {
  return (
    <Field data-invalid={!!errors.code}>
      <FieldLabel htmlFor={id}>Verification code</FieldLabel>
      <Controller
        control={control}
        name="code"
        render={({ field }) => (
          <InputOTP
            id={id}
            maxLength={6}
            value={field.value}
            onChange={field.onChange}
            aria-invalid={!!errors.code}
          >
            <InputOTPGroup>
              {Array.from({ length: 6 }).map((_, index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        )}
      />
      <FieldDescription>{description}</FieldDescription>
      <FieldError errors={[errors.code]} />
    </Field>
  );
}
