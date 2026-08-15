export interface AuthUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
}

export type AuthFlowPurpose = "login" | "register" | "reset-password" | "social";

export type AuthFlowStep =
  | "login"
  | "register"
  | "forgot-password"
  | "verify-email"
  | "verify-otp"
  | "two-factor"
  | "reset-password";

export interface PendingAuth {
  step: AuthFlowStep;
  email: string;
  name?: string;
  purpose: AuthFlowPurpose;
  provider?: string;
}

export type SocialProvider = "google" | "github" | "microsoft";
