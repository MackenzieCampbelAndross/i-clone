import { useApp } from '../context/AppContext'
import { Avatar } from './Avatar'

interface SuggestionsPanelProps {
  onSelectUser: (userId: string) => void
}

export function SuggestionsPanel({ onSelectUser }: SuggestionsPanelProps) {
  const { currentUser, users, toggleFollow } = useApp()

  if (!currentUser) return null

  const suggestions = users.filter((u) => u.id !== currentUser.id).slice(0, 5)

  return (
    <aside className="hidden lg:block w-[300px] flex-shrink-0 pt-2">
      {/* Current User Card */}
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => onSelectUser(currentUser.id)}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <Avatar src={currentUser.avatar} alt={currentUser.username} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{currentUser.username}</p>
            <p className="text-xs text-[var(--muted)] truncate">
              {currentUser.fullName}
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => onSelectUser(currentUser.id)}
          className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
        >
          Profile
        </button>
      </div>

      {/* Suggested Accounts */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-[var(--muted)]">
          Suggested for you
        </span>
      </div>

      <div className="space-y-3">
        {suggestions.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelectUser(user.id)}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
            >
              <Avatar src={user.avatar} alt={user.username} size="sm" />
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate hover:underline">
                  {user.username}
                </p>
                <p className="text-[11px] text-[var(--muted)] truncate">
                  {user.fullName}
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => toggleFollow(user.id)}
              className={`text-xs font-semibold cursor-pointer ${
                user.isFollowing
                  ? 'text-[var(--muted)] hover:text-[var(--fg)]'
                  : 'text-[var(--accent)] hover:text-[var(--accent-hover)]'
              }`}
            >
              {user.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[11px] text-[var(--muted)] leading-relaxed">
        Instagram Clone · Local Demo (No Database) · Data stored in your browser
      </p>
    </aside>
  )
}
