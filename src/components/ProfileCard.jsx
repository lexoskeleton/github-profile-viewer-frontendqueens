import StatBox from "./StatBox";

export default function ProfileCard({ profile }) {
  return (
    <div className="mb-6 rounded-2xl border p-5 shadow-sm">
      <div className="flex items-start gap-5">
        <img
          src={profile.avatar_url}
          alt={profile.login}
          className="h-20 w-20 rounded-2xl"
        />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-2xl font-semibold">
              {profile.name || profile.login}
            </div>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              @{profile.login}
            </a>
          </div>
          {profile.bio && <p className="mt-1 text-gray-700">{profile.bio}</p>}
          <div className="mt-3 grid grid-cols-3 gap-3 sm:max-w-md">
            <StatBox label="Repos" value={profile.public_repos} />
            <StatBox label="Followers" value={profile.followers} />
            <StatBox label="Following" value={profile.following} />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-600">
            {profile.company && <span>🏢 {profile.company}</span>}
            {profile.location && <span>📍 {profile.location}</span>}
            {profile.blog && (
              <a
                className="text-blue-600 hover:underline"
                href={profile.blog}
                target="_blank"
                rel="noreferrer"
              >
                🔗 Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
