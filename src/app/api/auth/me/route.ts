import { auth } from '@/auth';
import { UnauthorizedError } from '@/lib/api/errors';
import { handleApiRoute } from '@/lib/api/handler';
import { successResponse } from '@/lib/api/response';
import type { RoleName } from '@/types';

export async function GET() {
	return handleApiRoute(async () => {
		const session = await auth();

		if (!session?.user?.id) {
			throw new UnauthorizedError();
		}

		return successResponse({
			id: session.user.id,
			fullName: session.user.name ?? 'User',
			email: session.user.email ?? '',
			role: 'ADMIN' as RoleName,
		});
	});
}
