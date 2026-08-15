import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { roleNameSchema, userStatusSchema } from './enums.schema';
import {
	optionalString,
	passwordSchema,
	requiredEmail,
	requiredString,
} from './fields.schema';
import { PERMISSION_ACTIONS } from '@/constants';

const permissionActionSchema = z.enum(PERMISSION_ACTIONS);

export const createRoleSchema = z.object({
	roleName: roleNameSchema,
	description: optionalString,
	permissions: z.record(z.string(), z.array(permissionActionSchema)).optional(),
});

export const updateRoleSchema = createRoleSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteRoleSchema = deleteSchema;

export const searchRoleSchema = paginationSchema.extend({
	roleName: roleNameSchema.optional(),
});

export const createUserSchema = z.object({
	fullName: requiredString('Full name is required.'),
	email: requiredEmail,
	phone: optionalString,
	password: passwordSchema,
	roleId: objectIdSchema,
	status: userStatusSchema.optional(),
});

export const updateUserSchema = createUserSchema
	.partial()
	.extend({
		id: objectIdSchema,
		password: passwordSchema.optional(),
	});

export const deleteUserSchema = deleteSchema;

export const searchUserSchema = paginationSchema.extend({
	roleId: objectIdSchema.optional(),
	status: userStatusSchema.optional(),
});

export const resetPasswordSchema = z.object({
	id: objectIdSchema,
	password: passwordSchema,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type SearchUserInput = z.infer<typeof searchUserSchema>;
export type CreateRoleInput = z.infer<typeof createRoleSchema>;
