import { useState, useMemo, useEffect } from "react";
import SearchForm from "../components/SearchForm";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";

const GH_API = "https://api.github.com";

export default function Home() {
  const [username, setUsername] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const token = useMemo(() => {
    const envToken = import.meta?.env?.VITE_GITHUB_TOKEN;
    return tokenInput?.trim() || envToken || "";
  }, [tokenInput]);

  const headers = useMemo(() => {
    const h = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    if (token) h["Authorization"] = `Bearer ${token}`;
    return h;
  }, [token]);

  async function fetchProfile(u) {
    const res = await fetch(`${GH_API}/users/${u}`, { headers });
    if (!res.ok) throw new Error(`User lookup failed (${res.status})`);
    return res.json();
  }

  async function fetchRepos(u, page = 1) {
    const res = await fetch(
      `${GH_API}/users/${u}/repos?sort=updated&per_page=10&page=${page}`,
      { headers }
    );
    if (!res.ok) throw new Error(`Repo list failed (${res.status})`);
    return res.json();
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!username.trim()) return;
    setError("");
    setIsLoading(true);
    setProfile(null);
    setRepos([]);
    setPage(1);
    try {
      const [p, r] = await Promise.all([
        fetchProfile(username.trim()),
        fetchRepos(username.trim(), 1),
      ]);
      setProfile(p);
      setRepos(r);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!profile) return;
    (async () => {
      try {
        setIsLoading(true);
        const r = await fetchRepos(profile.login, page);
        setRepos(r);
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setIsLoading(false);
      }
    })();
  }, [page]);

  return (
    <div className="flex justify-center items-start min-h-screen py-12 px-4">
      <div className="w-full max-w-4xl rounded-2xl bg-white/30 backdrop-blur-md shadow-2xl p-8 text-gray-900">
        <h1 className="mb-6 text-3xl font-bold text-center text-gray-800">
          GitHub Profile Viewer
        </h1>

        <SearchForm
          username={username}
          setUsername={setUsername}
          tokenInput={tokenInput}
          setTokenInput={setTokenInput}
          isLoading={isLoading}
          onSubmit={handleSearch}
        />

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50/80 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {profile && <ProfileCard profile={profile} />}
        {profile && <RepoList repos={repos} />}

        {!profile && (
          <div className="rounded-2xl border border-gray-200/60 bg-white/50 p-6 text-gray-700 text-center">
            Try a username like{" "}
            <code className="rounded bg-gray-100/80 px-1">frontendqueens</code> or{" "}
            <code className="rounded bg-gray-100/80 px-1">vercel</code>.
          </div>
        )}
      </div>
    </div>
  );
}

