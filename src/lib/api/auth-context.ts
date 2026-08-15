import { auth } from '@/auth';

export type ApiContext = {
	userId?: string;
};

export async function getApiContext(): Promise<ApiContext> {
	const session = await auth();
	return {
		userId: session?.user?.id,
	};
}
