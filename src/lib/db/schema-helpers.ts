import { Schema, type SchemaOptions } from 'mongoose';

export { Schema };

export const auditFields = {
	createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
	updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
};

export const defaultSchemaOptions: SchemaOptions = {
	timestamps: true,
	toJSON: {
		virtuals: true,
		transform(_doc, ret: Record<string, unknown>) {
			ret.id = String(ret._id ?? '');
			delete ret.__v;
			return ret;
		},
	},
	toObject: { virtuals: true },
};
