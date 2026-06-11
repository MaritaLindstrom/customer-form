<script lang="ts">
	const { data } = $props() as {
		data: {
			user: {
				name?: string;
				email?: string;
			};
			submissions: Array<{
				id: number;
				name: string;
				email: string;
				country: string;
				createdAt: string;
			}>;
		};
	};
</script>

<main>
	<nav class="breadcrumbs">
		<a href="/">← Home</a>
	</nav>

	<h1>Admin submissions</h1>
	<p>Welcome {data.user.name ?? data.user.email}</p>

	{#if data.submissions.length === 0}
		<p>No submissions have been received yet.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Name</th>
					<th>Email</th>
					<th>Country</th>
					<th>Submitted</th>
				</tr>
			</thead>
			<tbody>
				{#each data.submissions as item}
					<tr>
						<td>{item.name}</td>
						<td>{item.email}</td>
						<td>{item.country}</td>
						<td>{new Date(item.createdAt).toLocaleString()}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</main>

<style>
	main {
		max-width: 860px;
		margin: var(--spacing-lg) auto;
		padding: var(--spacing-md);
	}

	.breadcrumbs {
		margin-bottom: var(--spacing-md);
	}

	.breadcrumbs a {
		color: var(--color-primary);
		text-decoration: none;
		font-size: var(--font-size-base);
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		margin-top: var(--spacing-md);
	}

	th,
	td {
		padding: var(--spacing-sm) var(--spacing-md);
		border: 1px solid var(--color-border-subtle);
		text-align: left;
	}

	th {
		background: #f6f6f6;
	}
</style>
