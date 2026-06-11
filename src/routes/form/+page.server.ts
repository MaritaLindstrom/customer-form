import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { db } from '$lib/server/db';
import { submission } from '$lib/server/db/schema';

export const actions: Actions = {
	default: async (event) => {
		const formData = await event.request.formData();
		const name = formData.get('name')?.toString().trim() ?? '';
		const email = formData.get('email')?.toString().trim() ?? '';
		const country = formData.get('country')?.toString().trim() ?? '';

		const errors = {
			name: '',
			email: '',
			country: ''
		};

		if (!name) errors.name = 'Name is required.';
		if (!email) errors.email = 'Email is required.';
		if (!country) errors.country = 'Country is required.';

		if (errors.name || errors.email || errors.country) {
			return fail(400, {
				errors,
				values: { name, email, country }
			});
		}

		await db.insert(submission).values({ name, email, country });

		return { success: true };
	}
};
