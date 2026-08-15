import { z } from "zod";
import { departmentNames } from "@/data/users-data";

export const userRoleIds = [
  "admin",
  "manager",
  "sales-agent",
  "support-agent",
  "accountant",
] as const;

export const userDepartments = departmentNames as unknown as readonly [
  string,
  ...string[],
];

export const userFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  phone: z.string().trim(),
  role: z.enum(userRoleIds, { message: "Role is required." }),
  department: z.string().trim().min(1, "Department is required."),
  managerId: z.string().trim(),
  status: z.enum(["active", "inactive"]),
});

export const departmentFormSchema = z.object({
  name: z.string().trim().min(1, "Department name is required."),
  description: z.string().trim(),
  headName: z.string().trim().min(1, "Department head is required."),
});

export type UserFormData = z.infer<typeof userFormSchema>;
export type DepartmentFormData = z.infer<typeof departmentFormSchema>;
