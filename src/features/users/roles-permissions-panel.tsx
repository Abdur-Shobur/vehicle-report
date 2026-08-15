"use client";

import * as React from "react";
import { toast } from "sonner";
import type { PermissionKey, UserRoleId } from "@/types/crm";
import { permissionDefinitions } from "@/data/users-data";
import { useUsers } from "@/features/users/users-context";
import { roleBadgeStyles, userRoleLabels } from "@/features/users/user-utils";
import { useSound } from "@/components/providers/sound-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Shield } from "lucide-react";

export function RolesPermissionsPanel() {
  const { roles, updateRolePermission } = useUsers();
  const { playUpdate } = useSound();
  const [selectedRoleId, setSelectedRoleId] = React.useState<UserRoleId>("manager");

  const selectedRole = roles.find((role) => role.id === selectedRoleId);
  const permissionGroups = Array.from(
    new Set(permissionDefinitions.map((permission) => permission.group))
  );

  const handleToggle = (permissionKey: PermissionKey, enabled: boolean) => {
    updateRolePermission(selectedRoleId, permissionKey, enabled);
    playUpdate();
    const label =
      permissionDefinitions.find((item) => item.key === permissionKey)?.label ??
      permissionKey;
    toast.message(
      `${userRoleLabels[selectedRoleId]}: ${label} ${enabled ? "enabled" : "disabled"}.`
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="space-y-3">
        {roles.map((role) => (
          <Card
            key={role.id}
            className={
              selectedRoleId === role.id ? "border-primary ring-1 ring-primary" : undefined
            }
          >
            <button
              type="button"
              className="w-full text-left"
              onClick={() => setSelectedRoleId(role.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{role.name}</CardTitle>
                  <Badge
                    variant="secondary"
                    className={roleBadgeStyles[role.id]}
                  >
                    {role.userCount}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{role.description}</p>
              </CardContent>
            </button>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="size-4" />
            Permissions — {selectedRole?.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Toggle capabilities for the selected role. Changes apply immediately in
            this mock workspace.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3 sm:hidden">
            <Label htmlFor="role-select">Role</Label>
            <Select
              value={selectedRoleId}
              onValueChange={(value) => setSelectedRoleId(value as UserRoleId)}
            >
              <SelectTrigger id="role-select" className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {permissionGroups.map((group) => (
            <div key={group} className="space-y-3">
              <h3 className="text-sm font-semibold">{group}</h3>
              <div className="space-y-2">
                {permissionDefinitions
                  .filter((permission) => permission.group === group)
                  .map((permission) => (
                    <div
                      key={permission.key}
                      className="flex items-center justify-between rounded-lg border px-4 py-3"
                    >
                      <Label htmlFor={permission.key} className="cursor-pointer">
                        {permission.label}
                      </Label>
                      <Switch
                        id={permission.key}
                        checked={
                          selectedRole?.permissions[permission.key] ?? false
                        }
                        onCheckedChange={(checked) =>
                          handleToggle(permission.key, checked)
                        }
                        disabled={selectedRoleId === "admin"}
                      />
                    </div>
                  ))}
              </div>
            </div>
          ))}
          {selectedRoleId === "admin" && (
            <p className="text-xs text-muted-foreground">
              Admin role has all permissions enabled and cannot be restricted.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
