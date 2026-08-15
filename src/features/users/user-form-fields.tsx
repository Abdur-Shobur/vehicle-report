'use client';

import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import type { UserFormData } from '@/features/users/user-schema';
import { userRoleIds } from '@/features/users/user-schema';
import { userRoleLabels } from '@/features/users/user-utils';
import { useUsers } from '@/features/users/users-context';
import { Controller, type UseFormReturn } from 'react-hook-form';

interface UserFormFieldsProps {
	form: UseFormReturn<UserFormData>;
	idPrefix?: string;
	excludeUserId?: string;
}

export function UserFormFields({
	form,
	idPrefix = 'user',
	excludeUserId,
}: UserFormFieldsProps) {
	const { users, departments } = useUsers();
	const {
		register,
		control,
		formState: { errors },
	} = form;

	const managerOptions = users.filter((user) => user.id !== excludeUserId);

	return (
		<div className="grid gap-4">
			<Field data-invalid={!!errors.name}>
				<FieldLabel htmlFor={`${idPrefix}-name`}>Full Name</FieldLabel>
				<Input
					id={`${idPrefix}-name`}
					placeholder="John Doe"
					aria-invalid={!!errors.name}
					{...register('name')}
				/>
				<FieldError errors={[errors.name]} />
			</Field>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.email}>
					<FieldLabel htmlFor={`${idPrefix}-email`}>Email</FieldLabel>
					<Input
						id={`${idPrefix}-email`}
						type="email"
						placeholder="john@db.com"
						aria-invalid={!!errors.email}
						{...register('email')}
					/>
					<FieldError errors={[errors.email]} />
				</Field>

				<Field>
					<FieldLabel htmlFor={`${idPrefix}-phone`}>Phone</FieldLabel>
					<Input
						id={`${idPrefix}-phone`}
						placeholder="+1 555-0100"
						{...register('phone')}
					/>
				</Field>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.role}>
					<FieldLabel htmlFor={`${idPrefix}-role`}>Role</FieldLabel>
					<Controller
						control={control}
						name="role"
						render={({ field }) => (
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger
									id={`${idPrefix}-role`}
									className="w-full"
									aria-invalid={!!errors.role}
								>
									<SelectValue placeholder="Select role" />
								</SelectTrigger>
								<SelectContent>
									{userRoleIds.map((role) => (
										<SelectItem key={role} value={role}>
											{userRoleLabels[role]}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
					<FieldError errors={[errors.role]} />
				</Field>

				<Field data-invalid={!!errors.department}>
					<FieldLabel htmlFor={`${idPrefix}-department`}>Department</FieldLabel>
					<Controller
						control={control}
						name="department"
						render={({ field }) => (
							<Select value={field.value} onValueChange={field.onChange}>
								<SelectTrigger
									id={`${idPrefix}-department`}
									className="w-full"
									aria-invalid={!!errors.department}
								>
									<SelectValue placeholder="Select department" />
								</SelectTrigger>
								<SelectContent>
									{departments.map((department) => (
										<SelectItem key={department.id} value={department.name}>
											{department.name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
					<FieldError errors={[errors.department]} />
				</Field>
			</div>

			<Field>
				<FieldLabel htmlFor={`${idPrefix}-manager`}>Reports to</FieldLabel>
				<Controller
					control={control}
					name="managerId"
					render={({ field }) => (
						<Select
							value={field.value || 'none'}
							onValueChange={(value) =>
								field.onChange(value === 'none' ? '' : value)
							}
						>
							<SelectTrigger id={`${idPrefix}-manager`} className="w-full">
								<SelectValue placeholder="No manager" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="none">No manager</SelectItem>
								{managerOptions.map((user) => (
									<SelectItem key={user.id} value={user.id}>
										{user.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					)}
				/>
			</Field>

			<Field data-invalid={!!errors.status}>
				<FieldLabel htmlFor={`${idPrefix}-status`}>Status</FieldLabel>
				<Controller
					control={control}
					name="status"
					render={({ field }) => (
						<Select value={field.value} onValueChange={field.onChange}>
							<SelectTrigger
								id={`${idPrefix}-status`}
								className="w-full"
								aria-invalid={!!errors.status}
							>
								<SelectValue placeholder="Select status" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="active">Active</SelectItem>
								<SelectItem value="inactive">Inactive</SelectItem>
							</SelectContent>
						</Select>
					)}
				/>
				<FieldError errors={[errors.status]} />
			</Field>
		</div>
	);
}
