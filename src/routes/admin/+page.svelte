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
		margin: 2rem auto;
		padding: 1rem;
	}

	.breadcrumbs {
		margin-bottom: 1rem;
	}

	.breadcrumbs a {
		color: #0c4a6e;
		text-decoration: none;
		font-size: 0.95rem;
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		margin-top: 1rem;
	}

	th,
	td {
		padding: 0.85rem 0.75rem;
		border: 1px solid #ddd;
		text-align: left;
	}

	th {
		background: #f6f6f6;
	}
</style>
