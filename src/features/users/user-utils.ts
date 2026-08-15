import type { User, UserRoleId } from "@/types/crm";
import type { UserFormData } from "@/features/users/user-schema";
import { userRoleIds } from "@/features/users/user-schema";
import { userRoleLabels } from "@/data/users-data";

export { userRoleIds, userRoleLabels };

export const roleBadgeStyles: Record<UserRoleId, string> = {
  admin: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  manager: "bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300",
  "sales-agent": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  "support-agent": "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  accountant: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

export const defaultUserFormData: UserFormData = {
  name: "",
  email: "",
  phone: "",
  role: "sales-agent",
  department: "Sales",
  managerId: "",
  status: "active",
};

export function userToFormData(user: User): UserFormData {
  return {
    name: user.name,
    email: user.email,
    phone: user.phone ?? "",
    role: user.role,
    department: user.department,
    managerId: user.managerId ?? "",
    status: user.status,
  };
}

export function createUserFromForm(data: UserFormData, id?: string): User {
  return {
    id: id ?? crypto.randomUUID(),
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim() || undefined,
    role: data.role,
    department: data.department,
    managerId: data.managerId.trim() || undefined,
    status: data.status,
    lastActive: new Date().toISOString(),
  };
}

export function getManagerName(
  users: User[],
  managerId?: string
): string | undefined {
  if (!managerId) return undefined;
  return users.find((user) => user.id === managerId)?.name;
}

export function getDirectReports(users: User[], managerId: string): User[] {
  return users.filter((user) => user.managerId === managerId);
}

export function getTopLevelUsers(users: User[]): User[] {
  return users.filter((user) => !user.managerId);
}
