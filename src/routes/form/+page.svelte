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
		margin: 2rem auto;
		padding: 1rem;
	}

	label {
		display: grid;
		gap: 0.4rem;
		margin-bottom: 1rem;
	}

	input {
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #ccc;
		border-radius: 8px;
		font: inherit;
	}

	select {
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #ccc;
		border-radius: 8px;
		font: inherit;
		background-color: white;
	}

	button {
		padding: 0.9rem 1.2rem;
		border: none;
		border-radius: 8px;
		background: #111;
		color: white;
		font: inherit;
		cursor: pointer;
	}

	.success {
		color: #0b6623;
	}

	.breadcrumbs {
		margin-bottom: 1.5rem;
	}

	.breadcrumbs a {
		color: #0c4a6e;
		text-decoration: none;
		font-size: 0.95rem;
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
	}

	.field-error {
		margin: 0.25rem 0 1rem;
		color: #991b1b;
		font-size: 0.95rem;
	}
</style>
