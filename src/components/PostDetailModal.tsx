import React, { useEffect, useState } from 'react'
import {
  BadgeCheck,
  Bookmark,
  Heart,
  MessageCircle,
  Send,
  Trash2,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '../context/AppContext'
import { cn, formatCount, formatRelativeTime } from '../lib/utils'
import { Avatar } from './Avatar'
import { FILTER_CSS } from './PostCard'

interface PostDetailModalProps {
  postId: string | null
  onClose: () => void
  onSelectUser: (userId: string) => void
}

export function PostDetailModal({
  postId,
  onClose,
  onSelectUser,
}: PostDetailModalProps) {
  const {
    currentUser,
    posts,
    getUserById,
    toggleLike,
    toggleSave,
    addComment,
    deletePost,
  } = useApp()

  const [comment, setComment] = useState('')

  useEffect(() => {
    if (!postId) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [postId, onClose])

  if (!postId || !currentUser) return null
  const post = posts.find((p) => p.id === postId)
  if (!post) return null
  const author = getUserById(post.userId)
  if (!author) return null

  const isLiked = post.likes.includes(currentUser.id)
  const isSaved = post.savedBy.includes(currentUser.id)
  const isOwner = post.userId === currentUser.id

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return
    addComment(post.id, comment)
    setComment('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Post by ${author.username}`}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="absolute top-4 right-4 text-white/90 hover:text-white p-2 rounded-full bg-black/40 cursor-pointer"
      >
        <X className="size-6" aria-hidden="true" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[920px] max-h-[88vh] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] grid grid-cols-1 md:grid-cols-[1.2fr_1fr] shadow-2xl"
      >
        {/* Left Image */}
        <div className="bg-black flex items-center justify-center min-h-[280px] max-h-[55vh] md:max-h-[88vh]">
          <img
            src={post.imageUrl}
            alt={post.caption || `Post by ${author.username}`}
            className={cn(
              'w-full h-full object-contain',
              FILTER_CSS[post.filter ?? 'none']
            )}
          />
        </div>

        {/* Right Comments & Meta */}
        <div className="flex flex-col max-h-[88vh]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
            <button
              type="button"
              onClick={() => {
                onSelectUser(author.id)
                onClose()
              }}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <Avatar src={author.avatar} alt={author.username} size="sm" />
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold">{author.username}</span>
                  {author.verified && (
                    <BadgeCheck className="size-3.5 text-[var(--accent)]" />
                  )}
                </div>
                {post.location && (
                  <p className="text-[11px] text-[var(--muted)]">{post.location}</p>
                )}
              </div>
            </button>

            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  deletePost(post.id)
                  onClose()
                }}
                aria-label="Delete post"
                className="p-1.5 rounded-full text-[var(--like)] hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption & Comments Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {post.caption && (
              <div className="flex gap-3">
                <Avatar src={author.avatar} alt={author.username} size="sm" />
                <div>
                  <p className="text-sm leading-snug">
                    <span className="font-semibold mr-1.5">{author.username}</span>
                    <span className="text-[var(--fg-secondary)]">{post.caption}</span>
                  </p>
                  <p className="text-[11px] text-[var(--muted)] mt-1">
                    {formatRelativeTime(post.createdAt)}
                  </p>
                </div>
              </div>
            )}

            {post.comments.length === 0 ? (
              <p className="text-xs text-[var(--muted)] py-6 text-center">
                No comments yet. Start the conversation.
              </p>
            ) : (
              post.comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <Avatar src={c.avatar} alt={c.username} size="sm" />
                  <div>
                    <p className="text-sm leading-snug">
                      <span className="font-semibold mr-1.5">{c.username}</span>
                      <span className="text-[var(--fg-secondary)]">{c.text}</span>
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-1">
                      {formatRelativeTime(c.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Actions + Form */}
          <div className="border-t border-[var(--border)] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleLike(post.id)}
                  aria-label={isLiked ? 'Unlike post' : 'Like post'}
                  className="cursor-pointer"
                >
                  <Heart
                    className={cn(
                      'size-6',
                      isLiked
                        ? 'fill-[var(--like)] text-[var(--like)]'
                        : 'text-[var(--fg)]'
                    )}
                    aria-hidden="true"
                  />
                </button>
                <MessageCircle className="size-6 text-[var(--fg)]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => toast.success('Link copied')}
                  aria-label="Share"
                  className="cursor-pointer"
                >
                  <Send className="size-6" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => toggleSave(post.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save post'}
                className="cursor-pointer"
              >
                <Bookmark
                  className={cn(
                    'size-6',
                    isSaved ? 'fill-[var(--fg)] text-[var(--fg)]' : 'text-[var(--fg)]'
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>

            <p className="text-sm font-semibold tabular-nums">
              {formatCount(post.likes.length)}{' '}
              {post.likes.length === 1 ? 'like' : 'likes'}
            </p>

            <form
              onSubmit={handleComment}
              className="pt-2 border-t border-[var(--border)] flex items-center gap-2"
            >
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
              <button
                type="submit"
                disabled={!comment.trim()}
                className="text-sm font-semibold text-[var(--accent)] disabled:opacity-40 cursor-pointer"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
