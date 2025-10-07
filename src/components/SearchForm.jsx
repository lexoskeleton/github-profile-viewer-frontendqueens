export default function SearchForm({
  username,
  setUsername,
  tokenInput,
  setTokenInput,
  isLoading,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="mb-6 grid gap-3 sm:grid-cols-5">
      <input
        type="text"
        placeholder="GitHub username"
        className="sm:col-span-3 rounded-2xl border px-4 py-3 outline-none focus:ring"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Personal access token (optional)"
        className="sm:col-span-2 rounded-2xl border px-4 py-3 outline-none focus:ring"
        value={tokenInput}
        onChange={(e) => setTokenInput(e.target.value)}
      />
      <button
        type="submit"
        className="rounded-2xl bg-black px-4 py-3 font-medium text-white hover:opacity-90 disabled:opacity-50"
        disabled={!username || isLoading}
      >
        {isLoading ? "Searching…" : "Search"}
      </button>
    </form>
  );
}
