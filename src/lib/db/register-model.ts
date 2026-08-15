import { model, models, type Model, type Schema } from 'mongoose';

export function registerModel<T>(
	name: string,
	schema: Schema,
	collection?: string
): Model<T> {
	if (models[name]) {
		return models[name] as Model<T>;
	}

	return collection
		? model<T>(name, schema, collection)
		: model<T>(name, schema);
}
