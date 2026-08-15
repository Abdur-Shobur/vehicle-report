"use client";

import { toast } from "sonner";
import type { AccessLevel, UserRoleId } from "@/types/crm";
import { useUsers } from "@/features/users/users-context";
import { userRoleLabels } from "@/features/users/user-utils";
import { useSound } from "@/components/providers/sound-provider";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const accessLevels: AccessLevel[] = ["none", "read", "write"];

const accessLevelStyles: Record<AccessLevel, string> = {
  none: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  read: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  write: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

export function AccessControlPanel() {
  const { accessModules, updateModuleAccess } = useUsers();
  const { playUpdate } = useSound();

  const handleChange = (
    moduleId: string,
    moduleName: string,
    roleId: UserRoleId,
    level: AccessLevel
  ) => {
    updateModuleAccess(moduleId, roleId, level);
    playUpdate();
    toast.message(`${moduleName}: ${userRoleLabels[roleId]} → ${level}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Lock className="size-4" />
          Module Access Control
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Set read/write access per CRM module for each role. Admin always has full
          access in this mock.
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Module</TableHead>
              {(Object.keys(userRoleLabels) as UserRoleId[]).map((roleId) => (
                <TableHead key={roleId} className="text-center">
                  {userRoleLabels[roleId]}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {accessModules.map((module) => (
              <TableRow key={module.id}>
                <TableCell>
                  <div className="font-medium">{module.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {module.description}
                  </div>
                </TableCell>
                {(Object.keys(userRoleLabels) as UserRoleId[]).map((roleId) => {
                  const level = module.access[roleId];
                  const isAdmin = roleId === "admin";

                  return (
                    <TableCell key={roleId} className="text-center">
                      {isAdmin ? (
                        <Badge className={accessLevelStyles.write}>write</Badge>
                      ) : (
                        <Select
                          value={level}
                          onValueChange={(value) =>
                            handleChange(
                              module.id,
                              module.name,
                              roleId,
                              value as AccessLevel
                            )
                          }
                        >
                          <SelectTrigger className="mx-auto h-8 w-[100px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {accessLevels.map((accessLevel) => (
                              <SelectItem key={accessLevel} value={accessLevel}>
                                {accessLevel}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
