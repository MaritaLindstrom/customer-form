import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { desc } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { submission } from '$lib/server/db/schema';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		throw redirect(302, '/demo/better-auth/login');
	}

	const submissions = await db
		.select()
		.from(submission)
		.orderBy(desc(submission.createdAt));

	return {
		user: event.locals.user,
		submissions
	};
};
