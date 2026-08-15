type MongoDoc = Record<string, unknown> & { _id?: unknown };

export function serializeDoc<T extends MongoDoc>(doc: T | null): T | null {
	if (!doc) return null;

	const serialized: MongoDoc = { ...doc };

	if (serialized._id != null) {
		serialized._id = String(serialized._id);
	}

	for (const [key, value] of Object.entries(serialized)) {
		if (
			value &&
			typeof value === 'object' &&
			'_bsontype' in (value as object) &&
			(value as { _bsontype?: string })._bsontype === 'ObjectID'
		) {
			serialized[key] = String(value);
		}
	}

	return serialized as T;
}

export function serializeDocs<T extends MongoDoc>(docs: T[]): T[] {
	return docs.map((doc) => serializeDoc(doc)!);
}
