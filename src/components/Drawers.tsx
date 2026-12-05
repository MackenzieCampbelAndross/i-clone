import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatRelativeTime } from '../lib/utils'
import { Avatar } from './Avatar'

interface SearchDrawerProps {
  open: boolean
  onClose: () => void
  onSelectUser: (userId: string) => void
}

export function SearchDrawer({
  open,
  onClose,
  onSelectUser,
}: SearchDrawerProps) {
  const { users } = useApp()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) =>
        u.username.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q)
    )
  }, [users, query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 bg-black/30 md:bg-transparent"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Search users"
        onClick={(e) => e.stopPropagation()}
        className="fixed top-0 bottom-0 left-0 md:left-[72px] xl:left-[244px] w-full max-w-[360px] bg-[var(--surface)] border-r border-[var(--border)] shadow-2xl p-5 flex flex-col"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Search</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mb-4">
          <Search
            className="size-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creators..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-1">
          {results.length === 0 ? (
            <p className="text-xs text-[var(--muted)] text-center py-8">
              No accounts found.
            </p>
          ) : (
            results.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  onSelectUser(u.id)
                  onClose()
                }}
                className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-[var(--surface-hover)] text-left cursor-pointer"
              >
                <Avatar src={u.avatar} alt={u.username} size="md" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{u.username}</p>
                  <p className="text-xs text-[var(--muted)] truncate">
                    {u.fullName}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

interface NotificationsDrawerProps {
  open: boolean
  onClose: () => void
  onSelectUser: (userId: string) => void
  onOpenPost: (postId: string) => void
}

export function NotificationsDrawer({
  open,
  onClose,
  onSelectUser,
  onOpenPost,
}: NotificationsDrawerProps) {
  const { notifications, getUserById, markAllNotificationsRead } = useApp()

  useEffect(() => {
    if (!open) return
    markAllNotificationsRead()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 bg-black/30 md:bg-transparent"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Notifications"
        onClick={(e) => e.stopPropagation()}
        className="fixed top-0 bottom-0 left-0 md:left-[72px] xl:left-[244px] w-full max-w-[360px] bg-[var(--surface)] border-r border-[var(--border)] shadow-2xl p-5 flex flex-col"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Notifications</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="p-1.5 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2">
          {notifications.map((item) => {
            const actor = getUserById(item.actorId)
            if (!actor) return null
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.postId) {
                    onOpenPost(item.postId)
                  } else {
                    onSelectUser(actor.id)
                  }
                  onClose()
                }}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-hover)] text-left cursor-pointer"
              >
                <Avatar src={actor.avatar} alt={actor.username} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-snug">
                    <span className="font-semibold mr-1">{actor.username}</span>
                    <span className="text-[var(--fg-secondary)]">{item.text}</span>
                  </p>
                  <p className="text-[11px] text-[var(--muted)] mt-0.5">
                    {formatRelativeTime(item.createdAt)}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
