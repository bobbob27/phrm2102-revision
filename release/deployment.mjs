const validRepo = /^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i;

export async function lastPagesDeployment(repo, api) {
  if (!validRepo.test(repo)) throw new Error('Expected the trusted GitHub Actions repository name.');
  const path = '/repos/' + repo + '/deployments';
  for (let page = 1; ; page++) {
    const deployments = await api(path + '?environment=github-pages&per_page=50&page=' + page);
    for (const { id, sha } of deployments) {
      if (!Number.isSafeInteger(id) || !/^[a-f0-9]{40}$/.test(sha)) throw new Error('Unexpected GitHub Pages deployment identity.');
      const statuses = await api(path + '/' + id + '/statuses?per_page=100');
      if (statuses.some(({ state }) => state === 'success')) return sha;
    }
    if (deployments.length < 50) return null;
  }
}

export async function githubPagesBaseline(env = process.env) {
  if (!env.GH_TOKEN || !env.GITHUB_API_URL || !env.GITHUB_REPOSITORY) throw new Error('Missing GitHub deployment context.');
  return lastPagesDeployment(env.GITHUB_REPOSITORY, async (path) => {
    const response = await fetch(new URL(path, env.GITHUB_API_URL), {
      headers: { Authorization: 'Bearer ' + env.GH_TOKEN, Accept: 'application/vnd.github+json' },
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('Could not verify the last Pages deployment (GitHub HTTP ' + response.status + ').');
    const result = await response.json();
    if (!Array.isArray(result)) throw new Error('Unexpected GitHub Pages API response.');
    return result;
  });
}
