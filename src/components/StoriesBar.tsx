import { useApp } from '../context/AppContext'
import { Avatar } from './Avatar'

interface StoriesBarProps {
  onOpenStory: (storyId: string) => void
}

export function StoriesBar({ onOpenStory }: StoriesBarProps) {
  const { stories, getUserById, currentUser } = useApp()

  if (!currentUser) return null

  return (
    <section
      aria-label="Stories"
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 mb-5"
    >
      <div className="flex items-center gap-4 overflow-x-auto pb-1">
        {stories.map((story) => {
          const user = getUserById(story.userId)
          if (!user) return null
          const isViewed = story.viewedBy.includes(currentUser.id)

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenStory(story.id)}
              className="flex flex-col items-center gap-1.5 min-w-[68px] group cursor-pointer active:scale-[0.96] transition-transform"
            >
              <Avatar
                src={user.avatar}
                alt={user.username}
                size="lg"
                hasStory
                storyViewed={isViewed}
              />
              <span className="text-[11px] text-[var(--fg)] max-w-[68px] truncate">
                {user.username}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
