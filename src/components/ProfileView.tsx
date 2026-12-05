import React, { useMemo, useState } from 'react'
import {
  BadgeCheck,
  Bookmark,
  Grid3X3,
  Heart,
  Link as LinkIcon,
  LogOut,
  MessageCircle,
  Pencil,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn, formatCount } from '../lib/utils'
import { Avatar } from './Avatar'
import { FILTER_CSS } from './PostCard'

interface ProfileViewProps {
  profileUserId: string
  onOpenDetail: (postId: string) => void
  onOpenMessages: () => void
}

export function ProfileView({
  profileUserId,
  onOpenDetail,
  onOpenMessages,
}: ProfileViewProps) {
  const {
    currentUser,
    getUserById,
    posts,
    toggleFollow,
    updateProfile,
    logout,
  } = useApp()

  const [tab, setTab] = useState<'posts' | 'saved'>('posts')
  const [editOpen, setEditOpen] = useState(false)

  const profileUser = getUserById(profileUserId) ?? currentUser

  const [fullName, setFullName] = useState(profileUser?.fullName ?? '')
  const [bio, setBio] = useState(profileUser?.bio ?? '')
  const [website, setWebsite] = useState(profileUser?.website ?? '')

  const userPosts = useMemo(
    () =>
      profileUser ? posts.filter((p) => p.userId === profileUser.id) : [],
    [posts, profileUser]
  )

  const savedPosts = useMemo(
    () =>
      profileUser
        ? posts.filter((p) => p.savedBy.includes(profileUser.id))
        : [],
    [posts, profileUser]
  )

  if (!profileUser || !currentUser) return null

  const isOwnProfile = profileUser.id === currentUser.id
  const displayedPosts = tab === 'posts' ? userPosts : savedPosts

  const openEditModal = () => {
    setFullName(profileUser.fullName)
    setBio(profileUser.bio)
    setWebsite(profileUser.website ?? '')
    setEditOpen(true)
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({ fullName, bio, website })
    setEditOpen(false)
  }

  return (
    <div className="max-w-[935px] mx-auto px-4 py-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 pb-8 border-b border-[var(--border)]">
        <Avatar
          src={profileUser.avatar}
          alt={profileUser.username}
          size="xl"
          hasStory
          storyViewed
        />

        <div className="flex-1 min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold flex items-center gap-1.5">
              {profileUser.username}
              {profileUser.verified && (
                <BadgeCheck className="size-4 text-[var(--accent)]" />
              )}
            </h1>

            {isOwnProfile ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={openEditModal}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <Pencil className="size-3.5" aria-hidden="true" />
                  Edit profile
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] px-3 py-1.5 text-xs font-semibold text-[var(--like)] cursor-pointer md:hidden"
                >
                  <LogOut className="size-3.5" aria-hidden="true" />
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFollow(profileUser.id)}
                  className={cn(
                    'rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors',
                    profileUser.isFollowing
                      ? 'border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)]'
                      : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
                  )}
                >
                  {profileUser.isFollowing ? 'Following' : 'Follow'}
                </button>
                <button
                  type="button"
                  onClick={onOpenMessages}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] px-4 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  Message
                </button>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm tabular-nums">
            <div>
              <span className="font-semibold">{userPosts.length}</span>{' '}
              <span className="text-[var(--muted)]">posts</span>
            </div>
            <div>
              <span className="font-semibold">
                {formatCount(profileUser.followersCount)}
              </span>{' '}
              <span className="text-[var(--muted)]">followers</span>
            </div>
            <div>
              <span className="font-semibold">
                {formatCount(profileUser.followingCount)}
              </span>{' '}
              <span className="text-[var(--muted)]">following</span>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-1 text-sm">
            <p className="font-semibold">{profileUser.fullName}</p>
            {profileUser.bio && (
              <p className="text-[var(--fg-secondary)] max-w-[60ch]">
                {profileUser.bio}
              </p>
            )}
            {profileUser.website && (
              <p className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                <LinkIcon className="size-3" aria-hidden="true" />
                {profileUser.website}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-10 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => setTab('posts')}
          className={cn(
            'inline-flex items-center gap-1.5 py-3 text-xs font-semibold tracking-wide border-t-2 -mt-px cursor-pointer',
            tab === 'posts'
              ? 'border-[var(--fg)] text-[var(--fg)]'
              : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
          )}
        >
          <Grid3X3 className="size-3.5" aria-hidden="true" />
          POSTS
        </button>

        {isOwnProfile && (
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={cn(
              'inline-flex items-center gap-1.5 py-3 text-xs font-semibold tracking-wide border-t-2 -mt-px cursor-pointer',
              tab === 'saved'
                ? 'border-[var(--fg)] text-[var(--fg)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
            )}
          >
            <Bookmark className="size-3.5" aria-hidden="true" />
            SAVED
          </button>
        )}
      </div>

      {/* Photo Grid */}
      {displayedPosts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm font-semibold">
            {tab === 'posts' ? 'No posts yet' : 'No saved posts yet'}
          </p>
          <p className="text-xs text-[var(--muted)] mt-1">
            {tab === 'posts'
              ? 'Share your first photo using Create.'
              : 'Tap the bookmark icon on any post to save it here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 sm:gap-2 pt-4">
          {displayedPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onOpenDetail(post.id)}
              className="group relative aspect-square bg-[var(--surface-subtle)] overflow-hidden rounded-sm sm:rounded-md cursor-pointer"
            >
              <img
                src={post.imageUrl}
                alt={post.caption || 'Profile post'}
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

      {/* Edit Profile Modal */}
      {editOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit profile"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold">Edit profile</h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                aria-label="Close"
                className="p-1 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-fullname"
                  className="block text-xs font-semibold text-[var(--muted)] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="edit-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-bio"
                  className="block text-xs font-semibold text-[var(--muted)] mb-1.5"
                >
                  Bio
                </label>
                <textarea
                  id="edit-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm resize-none focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-website"
                  className="block text-xs font-semibold text-[var(--muted)] mb-1.5"
                >
                  Website
                </label>
                <input
                  id="edit-website"
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="example.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  className="rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--surface-hover)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
