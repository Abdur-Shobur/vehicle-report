"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { DepartmentRecord } from "@/types/crm";
import {
  departmentFormSchema,
  type DepartmentFormData,
} from "@/features/users/user-schema";
import { useUsers } from "@/features/users/users-context";
import { useSound } from "@/components/providers/sound-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Building2, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";

const defaultDepartmentForm: DepartmentFormData = {
  name: "",
  description: "",
  headName: "",
};

function DepartmentForm({
  form,
  idPrefix,
}: {
  form: ReturnType<typeof useForm<DepartmentFormData>>;
  idPrefix: string;
}) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="grid gap-4">
      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor={`${idPrefix}-name`}>Department name</FieldLabel>
        <Input id={`${idPrefix}-name`} {...register("name")} />
        <FieldError errors={[errors.name]} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-head`}>Department head</FieldLabel>
        <Input id={`${idPrefix}-head`} {...register("headName")} />
        <FieldError errors={[errors.headName]} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-desc`}>Description</FieldLabel>
        <Textarea id={`${idPrefix}-desc`} rows={3} {...register("description")} />
      </Field>
    </div>
  );
}

export function DepartmentsPanel() {
  const { departments, createDepartment, updateDepartment, deleteDepartment } =
    useUsers();
  const { playCreate, playUpdate, playDelete, playError } = useSound();
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<DepartmentRecord | null>(null);
  const [deleting, setDeleting] = React.useState<DepartmentRecord | null>(null);

  const createForm = useForm<DepartmentFormData>({
    resolver: zodResolver(departmentFormSchema),
    defaultValues: defaultDepartmentForm,
  });

  const editForm = useForm<DepartmentFormData>({
    resolver: zodResolver(departmentFormSchema),
    defaultValues: defaultDepartmentForm,
  });

  React.useEffect(() => {
    if (editing) {
      editForm.reset({
        name: editing.name,
        description: editing.description,
        headName: editing.headName,
      });
    }
  }, [editing, editForm]);

  const handleCreate = createForm.handleSubmit((data) => {
    if (departments.some((dept) => dept.name.toLowerCase() === data.name.trim().toLowerCase())) {
      createForm.setError("name", { message: "Department already exists." });
      playError();
      return;
    }
    createDepartment({
      id: crypto.randomUUID(),
      name: data.name.trim(),
      description: data.description.trim(),
      headName: data.headName.trim(),
      memberCount: 0,
    });
    playCreate();
    toast.success("Department created.");
    createForm.reset(defaultDepartmentForm);
    setCreateOpen(false);
  });

  const handleUpdate = editForm.handleSubmit((data) => {
    if (!editing) return;
    updateDepartment({
      ...editing,
      name: data.name.trim(),
      description: data.description.trim(),
      headName: data.headName.trim(),
    });
    playUpdate();
    toast.success("Department updated.");
    setEditing(null);
  });

  const handleDelete = () => {
    if (!deleting) return;
    deleteDepartment(deleting.id);
    playDelete();
    toast.success(`${deleting.name} deleted.`);
    setDeleting(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 size-4" />
              Add Department
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Department</DialogTitle>
              <DialogDescription>Create a new organizational department.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreate}>
              <DepartmentForm form={createForm} idPrefix="create-dept" />
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Department</TableHead>
              <TableHead>Head</TableHead>
              <TableHead>Members</TableHead>
              <TableHead className="w-[70px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {departments.map((department) => (
              <TableRow key={department.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Building2 className="size-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{department.name}</div>
                      <div className="line-clamp-1 text-xs text-muted-foreground">
                        {department.description}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{department.headName}</TableCell>
                <TableCell>{department.memberCount}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setEditing(department)}>
                        <Pencil className="mr-2 size-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => setDeleting(department)}
                      >
                        <Trash2 className="mr-2 size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Department</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdate}>
            <DepartmentForm form={editForm} idPrefix="edit-dept" />
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete department?</AlertDialogTitle>
            <AlertDialogDescription>
              Users in {deleting?.name} will be moved to Unassigned.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
