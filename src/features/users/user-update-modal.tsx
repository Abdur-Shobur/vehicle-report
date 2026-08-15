"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { User } from "@/types/crm";
import {
  userFormSchema,
  type UserFormData,
} from "@/features/users/user-schema";
import {
  createUserFromForm,
  defaultUserFormData,
  userToFormData,
} from "@/features/users/user-utils";
import { UserFormFields } from "@/features/users/user-form-fields";
import { useUsers } from "@/features/users/users-context";
import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserUpdateModalProps {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingEmails: string[];
}

export function UserUpdateModal({
  user,
  open,
  onOpenChange,
  existingEmails,
}: UserUpdateModalProps) {
  const { updateUser } = useUsers();
  const { playUpdate, playError } = useSound();
  const form = useForm<UserFormData>({
    resolver: zodResolver(userFormSchema),
    defaultValues: defaultUserFormData,
  });

  React.useEffect(() => {
    if (user && open) form.reset(userToFormData(user));
  }, [user, open, form]);

  const onSubmit = form.handleSubmit((data) => {
    if (!user) return;

    const email = data.email.trim().toLowerCase();
    const emailTaken = existingEmails.some(
      (existing) =>
        existing.toLowerCase() === email &&
        existing.toLowerCase() !== user.email.toLowerCase()
    );

    if (emailTaken) {
      form.setError("email", {
        message: "A user with this email already exists.",
      });
      playError();
      return;
    }

    updateUser(createUserFromForm(data, user.id));
    playUpdate();
    toast.success("User updated successfully.");
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Update profile, role, department, and reporting line.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <UserFormFields
            form={form}
            idPrefix="update-user"
            excludeUserId={user?.id}
          />
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
