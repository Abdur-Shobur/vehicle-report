import { ROLES } from '@/constants';
import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { RoleDocument } from './documents';

const RoleSchema = new Schema(
	{
		roleName: {
			type: String,
			enum: Object.values(ROLES),
			required: true,
			unique: true,
		},
		description: { type: String },
		permissions: { type: Schema.Types.Mixed, default: {} },
	},
	defaultSchemaOptions
);

RoleSchema.index({ roleName: 1 });

export const RoleModel = registerModel<RoleDocument>(
	'Role',
	RoleSchema,
	'roles'
);
