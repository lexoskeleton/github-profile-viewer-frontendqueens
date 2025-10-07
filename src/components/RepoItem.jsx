export default function RepoItem({ repo }) {
  return (
    <a
      className="block rounded-xl border p-4 hover:shadow"
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="font-medium">{repo.name}</div>
        <div className="text-xs text-gray-500">★ {repo.stargazers_count}</div>
      </div>
      {repo.description && (
        <p className="mt-1 text-sm text-gray-600">{repo.description}</p>
      )}
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
        {repo.language && <span>{repo.language}</span>}
        <span>Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
        {repo.license?.spdx_id && <span>License: {repo.license.spdx_id}</span>}
      </div>
    </a>
  );
}
