import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { ActivityLogDocument } from './documents';

const ActivityLogSchema = new Schema(
	{
		module: { type: String, required: true, trim: true },
		action: { type: String, required: true, trim: true },
		userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		entityId: { type: Schema.Types.ObjectId, required: true },
		entityType: { type: String, required: true, trim: true },
		oldData: { type: Schema.Types.Mixed },
		newData: { type: Schema.Types.Mixed },
		createdAt: { type: Date, default: Date.now },
	},
	{ timestamps: false }
);

ActivityLogSchema.index({ module: 1, createdAt: -1 });
ActivityLogSchema.index({ entityId: 1, entityType: 1 });
ActivityLogSchema.index({ userId: 1 });
ActivityLogSchema.index({ action: 1 });

export const ActivityLogModel = registerModel<ActivityLogDocument>(
	'ActivityLog',
	ActivityLogSchema,
	'activity_logs'
);
