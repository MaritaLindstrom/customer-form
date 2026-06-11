<script lang="ts">
	const { data } = $props() as {
		data: {
			user?: {
				name?: string;
				email?: string;
			};
		};
	};
</script>

<div class="page-shell">
	<header>
		<h1>Customer Portal</h1>
		{#if data?.user}
			<form method="post" action="?/logout">
				<button class="logout-link" type="submit">Logout ({data.user.name ?? data.user.email})</button>
			</form>
		{:else}
			<a class="login-link" href="/demo/better-auth/login">Login</a>
		{/if}
	</header>

	<p>Select a page below to continue.</p>

	<div class="grid">
		<a class="card" href="/form">
			<h2>Customer interest form</h2>
			<p>Open public form for submitting name, email, and country.</p>
		</a>

		<a class="card" href="/admin">
			<h2>Admin page</h2>
			<p>Requires login to view all submitted registrations.</p>
		</a>
	</div>
</div>

<style>
	.page-shell {
		max-width: 900px;
		margin: 2rem auto;
		padding: 1rem;
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	h1 {
		font-size: clamp(2rem, 2.5vw, 3rem);
		margin: 0;
	}

	.login-link {
		font-weight: 600;
		color: #0c4a6e;
		text-decoration: none;
		border: 1px solid #0c4a6e;
		padding: 0.55rem 1rem;
		border-radius: 999px;
	}

	.login-link:hover {
		background: rgba(12, 74, 110, 0.08);
	}

	.logout-link {
		font-weight: 600;
		color: #0c4a6e;
		background: none;
		border: 1px solid #0c4a6e;
		padding: 0.55rem 1rem;
		border-radius: 999px;
		cursor: pointer;
		font: inherit;
	}

	.logout-link:hover {
		background: rgba(12, 74, 110, 0.08);
	}

	form {
		margin: 0;
	}

	p {
		max-width: 640px;
		line-height: 1.6;
		margin: 0 0 2rem;
	}

	.grid {
		display: grid;
		gap: 1.2rem;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	}

	.card {
		display: block;
		padding: 1.5rem;
		border: 1px solid #e2e8f0;
		border-radius: 18px;
		text-decoration: none;
		color: inherit;
		background: #fff;
		transition: transform 150ms ease, box-shadow 150ms ease;
	}

	.card:hover {
		transform: translateY(-3px);
		box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
	}

	.card h2 {
		margin: 0 0 0.75rem;
		font-size: 1.25rem;
	}

	.card p {
		margin: 0;
		color: #475569;
	}
</style>
