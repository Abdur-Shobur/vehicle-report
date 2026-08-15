import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppError } from '@/lib/api/errors';
import { errorResponse } from '@/lib/api/response';

export async function handleApiRoute<T>(handler: () => Promise<T>) {
	try {
		const data = await handler();
		return NextResponse.json(data);
	} catch (error) {
		if (error instanceof AppError) {
			return NextResponse.json(
				errorResponse(error.message, error.errors),
				{ status: error.statusCode }
			);
		}

		if (error instanceof ZodError) {
			const errors = error.flatten().fieldErrors as Record<string, string[]>;
			return NextResponse.json(
				errorResponse('Validation failed', errors),
				{ status: 400 }
			);
		}

		console.error('[API Error]', error);
		return NextResponse.json(
			errorResponse('Internal server error'),
			{ status: 500 }
		);
	}
}
