import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      initials: string;
      crmEmailVerified: boolean;
      twoFactorEnabled: boolean;
    };
  }

  interface User {
    id: string;
    name: string;
    email: string;
    initials: string;
    crmEmailVerified: boolean;
    twoFactorEnabled: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    initials: string;
    crmEmailVerified: boolean;
    twoFactorEnabled: boolean;
  }
}
