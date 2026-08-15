"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  userFormSchema,
  type UserFormData,
} from "@/features/users/user-schema";
import {
  createUserFromForm,
  defaultUserFormData,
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
  DialogTrigger,
} from "@/components/ui/dialog";

interface UserCreateModalProps {
  existingEmails: string[];
}

export function UserCreateModal({ existingEmails }: UserCreateModalProps) {
  const { createUser } = useUsers();
  const [open, setOpen] = React.useState(false);
  const { playCreate, playError } = useSound();
  const form = useForm<UserFormData>({
    resolver: zodResolver(userFormSchema),
    defaultValues: defaultUserFormData,
  });

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) form.reset(defaultUserFormData);
  };

  const onSubmit = form.handleSubmit((data) => {
    if (
      existingEmails.some(
        (email) => email.toLowerCase() === data.email.trim().toLowerCase()
      )
    ) {
      form.setError("email", {
        message: "A user with this email already exists.",
      });
      playError();
      return;
    }

    createUser(createUserFromForm(data));
    playCreate();
    toast.success("User created successfully.");
    form.reset(defaultUserFormData);
    setOpen(false);
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 size-4" />
          Add User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
          <DialogDescription>
            Create a new team member and assign role, department, and manager.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <UserFormFields form={form} idPrefix="create-user" />
          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create User</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
