import type { z } from 'zod';

export function parseSearchParams<S extends z.ZodType>(
	request: Request,
	schema: S
): z.infer<S> {
	const { searchParams } = new URL(request.url);
	const params = Object.fromEntries(searchParams.entries());
	return schema.parse(params);
}

export async function parseJsonBody<S extends z.ZodType>(
	request: Request,
	schema: S
): Promise<z.infer<S>> {
	const body = await request.json();
	return schema.parse(body);
}

export function getRouteId(
	params: { id: string } | Promise<{ id: string }>
): Promise<string> {
	return Promise.resolve(params).then((resolved) => resolved.id);
}
