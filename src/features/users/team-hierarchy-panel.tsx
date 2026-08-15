"use client";

import type { User } from "@/types/crm";
import { useUsers } from "@/features/users/users-context";
import {
  getDirectReports,
  getTopLevelUsers,
  roleBadgeStyles,
  userRoleLabels,
} from "@/features/users/user-utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GitBranch, Users } from "lucide-react";
import { cn } from "@/lib/utils";

function HierarchyNode({
  user,
  users,
  depth = 0,
}: {
  user: User;
  users: User[];
  depth?: number;
}) {
  const reports = getDirectReports(users, user.id);

  return (
    <div className={cn(depth > 0 && "ml-6 border-l border-dashed pl-4")}>
      <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
        <Avatar className="size-9">
          <AvatarFallback>
            {user.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <Badge variant="secondary" className={roleBadgeStyles[user.role]}>
          {userRoleLabels[user.role]}
        </Badge>
      </div>
      {reports.length > 0 && (
        <div className="mt-3 space-y-3">
          {reports.map((report) => (
            <HierarchyNode
              key={report.id}
              user={report}
              users={users}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function TeamHierarchyPanel() {
  const { users } = useUsers();
  const topLevel = getTopLevelUsers(users);
  const managers = users.filter((user) =>
    users.some((report) => report.managerId === user.id)
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{users.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Managers
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{managers.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Top-Level
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{topLevel.length}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GitBranch className="size-4" />
            Reporting Structure
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Team hierarchy based on each user&apos;s &quot;Reports to&quot; manager
            assignment.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {topLevel.length === 0 ? (
            <p className="text-sm text-muted-foreground">No users in hierarchy.</p>
          ) : (
            topLevel.map((user) => (
              <HierarchyNode key={user.id} user={user} users={users} />
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="size-4" />
            Unassigned Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {users.filter((user) => !user.managerId).length} users without a
            manager (top of hierarchy).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
