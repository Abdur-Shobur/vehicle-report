import { UsersProvider } from "@/features/users/users-context";

export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UsersProvider>{children}</UsersProvider>;
}
