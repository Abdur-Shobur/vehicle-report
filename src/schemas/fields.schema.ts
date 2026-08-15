import { z } from 'zod';

export const requiredString = (message: string) =>
	z.string().trim().min(1, message);

export const optionalString = z.string().trim().optional();

export const optionalEmail = z
	.string()
	.trim()
	.email('Enter a valid email address.')
	.optional()
	.or(z.literal(''));

export const requiredEmail = z
	.string()
	.trim()
	.min(1, 'Email is required.')
	.email('Enter a valid email address.');

export const moneySchema = z.coerce.number().min(0, 'Amount must be 0 or greater');

export const positiveNumberSchema = z.coerce
	.number()
	.positive('Value must be greater than 0');

export const nonNegativeIntSchema = z.coerce
	.number()
	.int()
	.min(0, 'Value must be 0 or greater');

export const yearSchema = z.coerce
	.number()
	.int()
	.min(1900, 'Invalid year')
	.max(2100, 'Invalid year')
	.optional();

export const dateSchema = z.coerce.date({
	message: 'Invalid date',
});

export const optionalObjectId = z
	.string()
	.regex(/^[a-f\d]{24}$/i, 'Invalid ID')
	.optional()
	.or(z.literal(''));

export const urlSchema = z.string().trim().url('Enter a valid URL.');

export const passwordSchema = z
	.string()
	.min(8, 'Password must be at least 8 characters.');
