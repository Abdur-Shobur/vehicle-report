export class AppError extends Error {
	constructor(
		public statusCode: number,
		message: string,
		public errors?: Record<string, string[]>
	) {
		super(message);
		this.name = 'AppError';
	}
}

export class NotFoundError extends AppError {
	constructor(message = 'Resource not found') {
		super(404, message);
		this.name = 'NotFoundError';
	}
}

export class ValidationError extends AppError {
	constructor(message = 'Validation failed', errors?: Record<string, string[]>) {
		super(400, message, errors);
		this.name = 'ValidationError';
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = 'Unauthorized') {
		super(401, message);
		this.name = 'UnauthorizedError';
	}
}

export class ForbiddenError extends AppError {
	constructor(message = 'Forbidden') {
		super(403, message);
		this.name = 'ForbiddenError';
	}
}
