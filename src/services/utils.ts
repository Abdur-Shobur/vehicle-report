export function buildTextSearchFilter(
	search: string | undefined,
	fields: string[]
): Record<string, unknown> | undefined {
	if (!search?.trim()) return undefined;

	return {
		$or: fields.map((field) => ({
			[field]: { $regex: search.trim(), $options: 'i' },
		})),
	};
}

export async function generateSequentialNumber(
	prefix: string,
	countFn: () => Promise<number>
): Promise<string> {
	const count = await countFn();
	return `${prefix}-${String(count + 1).padStart(5, '0')}`;
}
