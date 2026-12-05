import { useMemo, useState } from 'react'
import { Heart, MessageCircle, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn, formatCount } from '../lib/utils'
import { FILTER_CSS } from './PostCard'

interface ExploreViewProps {
  onOpenDetail: (postId: string) => void
}

const CATEGORIES = ['All', 'Photography', 'Architecture', 'Travel', 'Design'] as const

export function ExploreView({ onOpenDetail }: ExploreViewProps) {
  const { posts, getUserById } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((post) => {
      if (category !== 'All' && post.category !== category) return false
      if (!q) return true
      const author = getUserById(post.userId)
      return (
        post.caption.toLowerCase().includes(q) ||
        (post.location?.toLowerCase().includes(q) ?? false) ||
        (author?.username.toLowerCase().includes(q) ?? false)
      )
    })
  }, [posts, query, category, getUserById])

  return (
    <div className="max-w-[935px] mx-auto px-4 py-6">
      {/* Search + Category Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="size-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locations, captions, creators..."
            aria-label="Search explore posts"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer',
                category === cat
                  ? 'bg-[var(--fg)] text-[var(--surface)] border-[var(--fg)]'
                  : 'bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:bg-[var(--surface-hover)]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center">
          <p className="text-sm font-medium">No posts match your search</p>
          <p className="text-xs text-[var(--muted)] mt-1">
            Try clearing the filter or searching a different keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 sm:gap-2">
          {filteredPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onOpenDetail(post.id)}
              className="group relative aspect-square bg-[var(--surface-subtle)] overflow-hidden rounded-sm sm:rounded-md cursor-pointer"
            >
              <img
                src={post.imageUrl}
                alt={post.caption || 'Explore post'}
                loading="lazy"
                className={cn(
                  'w-full h-full object-cover transition-transform duration-300 group-hover:scale-105',
                  FILTER_CSS[post.filter ?? 'none']
                )}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-5 text-white text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Heart className="size-4 fill-white" aria-hidden="true" />
                  {formatCount(post.likes.length)}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <MessageCircle className="size-4 fill-white" aria-hidden="true" />
                  {formatCount(post.comments.length)}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
