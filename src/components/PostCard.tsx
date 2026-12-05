import React, { useState } from 'react'
import {
  BadgeCheck,
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Trash2,
} from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '../context/AppContext'
import { cn, formatCount, formatRelativeTime } from '../lib/utils'
import type { PhotoFilter, Post } from '../types/instagram'
import { Avatar } from './Avatar'

export const FILTER_CSS: Record<PhotoFilter, string> = {
  none: '',
  clarendon: 'contrast-125 saturate-125',
  gingham: 'sepia-[0.18] brightness-105 contrast-95',
  moon: 'grayscale contrast-115 brightness-105',
  lark: 'brightness-105 saturate-110 hue-rotate-[-6deg]',
}

interface PostCardProps {
  post: Post
  onOpenDetail: (postId: string) => void
  onSelectUser: (userId: string) => void
}

export function PostCard({
  post,
  onOpenDetail,
  onSelectUser,
}: PostCardProps) {
  const {
    currentUser,
    getUserById,
    toggleLike,
    toggleSave,
    addComment,
    deletePost,
  } = useApp()

  const [commentText, setCommentText] = useState('')
  const [showHeartPop, setShowHeartPop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const author = getUserById(post.userId)
  if (!author || !currentUser) return null

  const isLiked = post.likes.includes(currentUser.id)
  const isSaved = post.savedBy.includes(currentUser.id)
  const isOwner = post.userId === currentUser.id

  const handleDoubleTap = () => {
    toggleLike(post.id, true)
    setShowHeartPop(true)
    setTimeout(() => setShowHeartPop(false), 780)
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return
    addComment(post.id, commentText)
    setCommentText('')
  }

  return (
    <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-3">
        <button
          type="button"
          onClick={() => onSelectUser(author.id)}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <Avatar src={author.avatar} alt={author.username} size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-[var(--fg)] group-hover:underline truncate">
                {author.username}
              </span>
              {author.verified && (
                <BadgeCheck
                  className="size-3.5 text-[var(--accent)] flex-shrink-0"
                  aria-label="Verified"
                />
              )}
              <span className="text-xs text-[var(--muted)]">
                · {formatRelativeTime(post.createdAt)}
              </span>
            </div>
            {post.location && (
              <p className="text-[11px] text-[var(--muted)] truncate">
                {post.location}
              </p>
            )}
          </div>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Post options"
            className="p-1.5 rounded-full hover:bg-[var(--surface-hover)] text-[var(--fg)] cursor-pointer"
          >
            <MoreHorizontal className="size-5" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1 w-44 rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg p-1 z-20">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenDetail(post.id)
                }}
                className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                View post details
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  navigator.clipboard?.writeText(window.location.href)
                  toast.success('Link copied to clipboard')
                }}
                className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                Copy link
              </button>
              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    deletePost(post.id)
                  }}
                  className="w-full flex items-center gap-2 text-left px-3 py-2 text-xs text-[var(--like)] rounded-lg hover:bg-[var(--surface-hover)] cursor-pointer font-medium"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  Delete post
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Media */}
      <div
        onDoubleClick={handleDoubleTap}
        className="relative bg-[var(--surface-subtle)] aspect-[4/4] sm:aspect-[4/4.2] overflow-hidden select-none cursor-pointer"
      >
        <img
          src={post.imageUrl}
          alt={post.caption || `Post by ${author.username}`}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover',
            FILTER_CSS[post.filter ?? 'none']
          )}
        />
        {showHeartPop && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart
              className="size-24 text-white fill-white drop-shadow-xl animate-heart-pop"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              aria-label={isLiked ? 'Unlike post' : 'Like post'}
              className="p-1 -ml-1 rounded-full hover:bg-[var(--surface-hover)] active:scale-90 transition-transform cursor-pointer"
            >
              <Heart
                className={cn(
                  'size-6 transition-colors',
                  isLiked
                    ? 'fill-[var(--like)] text-[var(--like)]'
                    : 'text-[var(--fg)]'
                )}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => onOpenDetail(post.id)}
              aria-label="Comment on post"
              className="p-1 rounded-full hover:bg-[var(--surface-hover)] active:scale-90 transition-transform cursor-pointer"
            >
              <MessageCircle className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => toast.success('Share link copied')}
              aria-label="Share post"
              className="p-1 rounded-full hover:bg-[var(--surface-hover)] active:scale-90 transition-transform cursor-pointer"
            >
              <Send className="size-6" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(post.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save post'}
            className="p-1 -mr-1 rounded-full hover:bg-[var(--surface-hover)] active:scale-90 transition-transform cursor-pointer"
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

        {/* Likes */}
        <p className="text-sm font-semibold tabular-nums mb-1">
          {formatCount(post.likes.length)}{' '}
          {post.likes.length === 1 ? 'like' : 'likes'}
        </p>

        {/* Caption */}
        {post.caption && (
          <p className="text-sm text-[var(--fg)] leading-snug mb-1.5">
            <button
              type="button"
              onClick={() => onSelectUser(author.id)}
              className="font-semibold hover:underline mr-1.5 cursor-pointer"
            >
              {author.username}
            </button>
            <span className="text-[var(--fg-secondary)]">{post.caption}</span>
          </p>
        )}

        {/* Comments Preview */}
        {post.comments.length > 0 && (
          <div className="space-y-1 mt-1.5">
            {post.comments.length > 2 && (
              <button
                type="button"
                onClick={() => onOpenDetail(post.id)}
                className="text-xs text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                View all {post.comments.length} comments
              </button>
            )}
            {post.comments.slice(-2).map((c) => (
              <p key={c.id} className="text-xs leading-snug">
                <span className="font-semibold mr-1.5">{c.username}</span>
                <span className="text-[var(--fg-secondary)]">{c.text}</span>
              </p>
            ))}
          </div>
        )}

        {/* Add comment */}
        <form
          onSubmit={handleSubmitComment}
          className="mt-3 pt-2.5 border-t border-[var(--border)] flex items-center gap-2"
        >
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            aria-label="Add a comment"
            className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          {commentText.trim() && (
            <button
              type="submit"
              className="text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] cursor-pointer"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  )
}
