<script lang="ts">
	let { data } = $props() as {
		data: {
			countries: Array<{
				name: string;
				code: string;
			}>;
			success?: boolean;
			errors?: {
				name?: string;
				email?: string;
				country?: string;
			};
			values?: {
				name?: string;
				email?: string;
				country?: string;
			};
		};
	};

	function countryCodeToFlag(code: string): string {
		return [...code]
			.map((c) => String.fromCodePoint(c.charCodeAt(0) + 127397))
			.join('');
	}
</script>

<main>
	<nav class="breadcrumbs">
		<a href="/">← Home</a>
	</nav>

	<h1>Customer interest form</h1>
	<p>Submit your name, email, and country. The data will be saved to the database.</p>

	{#if data?.success}
		<p class="success">Thanks! Your submission has been saved.</p>
	{/if}

	<form method="post">
		<label>
			<span>Name</span>
			<input type="text" name="name" value={data?.values?.name ?? ''} required />
		</label>
		{#if data?.errors?.name}
			<p class="field-error">{data.errors.name}</p>
		{/if}

		<label>
			<span>Email</span>
			<input type="email" name="email" value={data?.values?.email ?? ''} required />
		</label>
		{#if data?.errors?.email}
			<p class="field-error">{data.errors.email}</p>
		{/if}

		<label>
			<span>Country</span>
			<select name="country" value={data?.values?.country ?? ''} required>
				<option value="">-- Select a country --</option>
				{#each data?.countries ?? [] as country (country.code)}
					<option value={country.name}>
						{countryCodeToFlag(country.code)} {country.name}
					</option>
				{/each}
			</select>
		</label>
		{#if data?.errors?.country}
			<p class="field-error">{data.errors.country}</p>
		{/if}

		<button type="submit">Submit</button>
	</form>
</main>

<style>
	main {
		max-width: 520px;
		margin: var(--spacing-lg) auto;
		padding: var(--spacing-md);
	}

	label {
		display: grid;
		gap: var(--spacing-xs);
		margin-bottom: var(--spacing-md);
	}

	input,
	select {
		width: 100%;
		padding: var(--spacing-sm);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--border-radius);
		font: inherit;
	}

	select {
		background-color: var(--color-background);
	}

	button {
		padding: var(--spacing-sm) var(--spacing-lg);
		border: none;
		border-radius: var(--border-radius);
		background: var(--color-primary);
		color: var(--color-background);
		font: inherit;
		cursor: pointer;
	}

	.success {
		color: #0b6623;
	}

	.breadcrumbs {
		margin-bottom: var(--spacing-lg);
	}

	.breadcrumbs a {
		color: var(--color-primary);
		text-decoration: none;
		font-size: var(--font-size-base);
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
	}

	.field-error {
		margin: 0.25rem 0 1rem;
		color: #991b1b;
		font-size: var(--font-size-base);
	}
</style>
