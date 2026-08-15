import { USER_STATUSES } from '@/constants';
import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { UserDocument } from './documents';

const UserSchema = new Schema(
	{
		fullName: { type: String, required: true, trim: true },
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		phone: { type: String, trim: true },
		passwordHash: { type: String, required: true, select: false },
		roleId: { type: Schema.Types.ObjectId, ref: 'Role', required: true },
		status: {
			type: String,
			enum: USER_STATUSES,
			default: 'ACTIVE',
		},
		...auditFields,
	},
	defaultSchemaOptions
);

UserSchema.index({ email: 1 });
UserSchema.index({ roleId: 1 });
UserSchema.index({ status: 1 });

export const UserModel = registerModel<UserDocument>(
	'User',
	UserSchema,
	'users'
);
