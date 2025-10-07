import RepoItem from "./RepoItem";

export default function RepoList({ repos }) {
  if (!repos.length) {
    return (
      <div className="rounded-xl border p-4 text-sm text-gray-600">
        No repositories found.
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {repos.map((repo) => (
        <RepoItem key={repo.id} repo={repo} />
      ))}
    </div>
  );
}
