"use client";

import { useUsers } from "@/features/users/users-context";
import { UserTable } from "@/features/users/user-table";
import { RolesPermissionsPanel } from "@/features/users/roles-permissions-panel";
import { TeamHierarchyPanel } from "@/features/users/team-hierarchy-panel";
import { DepartmentsPanel } from "@/features/users/departments-panel";
import { AccessControlPanel } from "@/features/users/access-control-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building2,
  GitBranch,
  Lock,
  Shield,
  Users,
} from "lucide-react";

export function UsersPageContent() {
  const { users, roles, departments } = useUsers();

  const activeUsers = users.filter((user) => user.status === "active").length;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          User & Role Management
        </h1>
        <p className="text-muted-foreground">
          Manage system users, roles, departments, team hierarchy, and access
          control.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Users className="size-4" />
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{users.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Users className="size-4" />
              Active
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{activeUsers}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Shield className="size-4" />
              Roles
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{roles.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="size-4" />
              Departments
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {departments.length}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="hierarchy">
            <GitBranch className="mr-1.5 size-4" />
            Team Hierarchy
          </TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="access">
            <Lock className="mr-1.5 size-4" />
            Access Control
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <UserTable />
        </TabsContent>

        <TabsContent value="roles">
          <RolesPermissionsPanel />
        </TabsContent>

        <TabsContent value="hierarchy">
          <TeamHierarchyPanel />
        </TabsContent>

        <TabsContent value="departments">
          <DepartmentsPanel />
        </TabsContent>

        <TabsContent value="access">
          <AccessControlPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
