import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import {
  DUMMY_CREDENTIALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_STORIES,
  INITIAL_THREADS,
  INITIAL_USERS,
} from '../data/mockData'
import type {
  MessageThread,
  NotificationItem,
  PhotoFilter,
  Post,
  Story,
  User,
} from '../types/instagram'

interface StoredAccount {
  username: string
  password: string
  userId: string
}

interface PersistedState {
  currentUserId: string | null
  users: User[]
  accounts: StoredAccount[]
  posts: Post[]
  stories: Story[]
  threads: MessageThread[]
  notifications: NotificationItem[]
  theme: 'light' | 'dark'
}

const STORAGE_KEY = 'insta_clone_state_v1'

const DEFAULT_ACCOUNTS: StoredAccount[] = DUMMY_CREDENTIALS.map((c) => ({
  username: c.username,
  password: c.password,
  userId: c.userId,
}))

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState
      if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.posts)) {
        return parsed
      }
    }
  } catch {
    // Fallback to initial data
  }
  return {
    currentUserId: null,
    users: INITIAL_USERS,
    accounts: DEFAULT_ACCOUNTS,
    posts: INITIAL_POSTS,
    stories: INITIAL_STORIES,
    threads: INITIAL_THREADS,
    notifications: INITIAL_NOTIFICATIONS,
    theme: 'light',
  }
}

interface AppContextValue {
  currentUser: User | null
  users: User[]
  posts: Post[]
  stories: Story[]
  threads: MessageThread[]
  notifications: NotificationItem[]
  unreadNotificationsCount: number
  unreadMessagesCount: number
  theme: 'light' | 'dark'
  toggleTheme: () => void
  login: (username: string, password: string) => { ok: boolean; error?: string }
  signup: (
    username: string,
    fullName: string,
    password: string
  ) => { ok: boolean; error?: string }
  logout: () => void
  switchAccount: (userId: string) => void
  getUserById: (userId: string) => User | undefined
  toggleLike: (postId: string, forceLike?: boolean) => void
  toggleSave: (postId: string) => void
  addComment: (postId: string, text: string) => void
  createPost: (input: {
    imageUrl: string
    caption: string
    location?: string
    filter?: PhotoFilter
  }) => void
  deletePost: (postId: string) => void
  toggleFollow: (targetUserId: string) => void
  updateProfile: (input: { fullName: string; bio: string; website?: string }) => void
  markStoryViewed: (storyId: string) => void
  sendMessage: (participantId: string, text: string) => void
  markThreadRead: (threadId: string) => void
  markAllNotificationsRead: () => void
  resetDemoData: () => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.theme])

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  )

  const getUserById = (userId: string) => state.users.find((u) => u.id === userId)

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }))
  }

  const login = (username: string, password: string) => {
    const normalized = username.trim().toLowerCase()
    if (!normalized || !password) {
      return { ok: false, error: 'Enter both username and password.' }
    }
    const account = state.accounts.find(
      (a) => a.username.toLowerCase() === normalized
    )
    if (!account || account.password !== password) {
      return {
        ok: false,
        error: 'Incorrect username or password. Try a demo account below.',
      }
    }
    setState((prev) => ({ ...prev, currentUserId: account.userId }))
    toast.success(`Signed in as @${account.username}`)
    return { ok: true }
  }

  const signup = (username: string, fullName: string, password: string) => {
    const cleanUsername = username.trim().toLowerCase().replace(/\s+/g, '.')
    const cleanName = fullName.trim()
    if (!cleanUsername || cleanUsername.length < 3) {
      return { ok: false, error: 'Username must be at least 3 characters.' }
    }
    if (!cleanName) {
      return { ok: false, error: 'Please enter your full name.' }
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' }
    }
    const exists = state.accounts.some(
      (a) => a.username.toLowerCase() === cleanUsername
    )
    if (exists) {
      return { ok: false, error: 'That username is already taken.' }
    }

    const newUserId = `u_${Date.now()}`
    const newUser: User = {
      id: newUserId,
      username: cleanUsername,
      fullName: cleanName,
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&q=80',
      bio: 'New to Instagram.',
      followersCount: 1,
      followingCount: 3,
      isFollowing: false,
    }

    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      accounts: [
        ...prev.accounts,
        { username: cleanUsername, password, userId: newUserId },
      ],
      currentUserId: newUserId,
    }))
    toast.success(`Welcome, @${cleanUsername}!`)
    return { ok: true }
  }

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }))
    toast('Signed out')
  }

  const switchAccount = (userId: string) => {
    const target = state.users.find((u) => u.id === userId)
    if (!target) return
    setState((prev) => ({ ...prev, currentUserId: userId }))
    toast.success(`Switched to @${target.username}`)
  }

  const toggleLike = (postId: string, forceLike?: boolean) => {
    if (!currentUser) return
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post
        const alreadyLiked = post.likes.includes(currentUser.id)
        if (forceLike && alreadyLiked) return post
        const nextLikes = alreadyLiked
          ? post.likes.filter((id) => id !== currentUser.id)
          : [...post.likes, currentUser.id]
        return { ...post, likes: nextLikes }
      }),
    }))
  }

  const toggleSave = (postId: string) => {
    if (!currentUser) return
    let savedNow = false
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post
        const alreadySaved = post.savedBy.includes(currentUser.id)
        savedNow = !alreadySaved
        const nextSaved = alreadySaved
          ? post.savedBy.filter((id) => id !== currentUser.id)
          : [...post.savedBy, currentUser.id]
        return { ...post, savedBy: nextSaved }
      }),
    }))
    toast.success(savedNow ? 'Saved to your collection' : 'Removed from saved')
  }

  const addComment = (postId: string, text: string) => {
    const trimmed = text.trim()
    if (!currentUser || !trimmed) return
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `c_${Date.now()}`,
              userId: currentUser.id,
              username: currentUser.username,
              avatar: currentUser.avatar,
              text: trimmed,
              createdAt: new Date().toISOString(),
            },
          ],
        }
      }),
    }))
  }

  const createPost = (input: {
    imageUrl: string
    caption: string
    location?: string
    filter?: PhotoFilter
  }) => {
    if (!currentUser) return
    const newPost: Post = {
      id: `p_${Date.now()}`,
      userId: currentUser.id,
      imageUrl: input.imageUrl,
      caption: input.caption.trim(),
      location: input.location?.trim() || undefined,
      category: 'Photography',
      filter: input.filter ?? 'none',
      likes: [],
      savedBy: [],
      comments: [],
      createdAt: new Date().toISOString(),
    }
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }))
    toast.success('Your post has been shared')
  }

  const deletePost = (postId: string) => {
    if (!currentUser) return
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter(
        (p) => !(p.id === postId && p.userId === currentUser.id)
      ),
    }))
    toast.success('Post deleted')
  }

  const toggleFollow = (targetUserId: string) => {
    if (!currentUser || targetUserId === currentUser.id) return
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id === targetUserId) {
          const nextFollowing = !u.isFollowing
          return {
            ...u,
            isFollowing: nextFollowing,
            followersCount: nextFollowing
              ? u.followersCount + 1
              : Math.max(0, u.followersCount - 1),
          }
        }
        if (u.id === currentUser.id) {
          const target = prev.users.find((x) => x.id === targetUserId)
          const wasFollowing = target?.isFollowing ?? false
          return {
            ...u,
            followingCount: wasFollowing
              ? Math.max(0, u.followingCount - 1)
              : u.followingCount + 1,
          }
        }
        return u
      }),
    }))
  }

  const updateProfile = (input: {
    fullName: string
    bio: string
    website?: string
  }) => {
    if (!currentUser) return
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              fullName: input.fullName.trim() || u.fullName,
              bio: input.bio.trim(),
              website: input.website?.trim() || undefined,
            }
          : u
      ),
    }))
    toast.success('Profile updated')
  }

  const markStoryViewed = (storyId: string) => {
    if (!currentUser) return
    setState((prev) => ({
      ...prev,
      stories: prev.stories.map((s) =>
        s.id === storyId && !s.viewedBy.includes(currentUser.id)
          ? { ...s, viewedBy: [...s.viewedBy, currentUser.id] }
          : s
      ),
    }))
  }

  const sendMessage = (participantId: string, text: string) => {
    const trimmed = text.trim()
    if (!currentUser || !trimmed) return

    const newMsg = {
      id: `m_${Date.now()}`,
      senderId: currentUser.id,
      text: trimmed,
      createdAt: new Date().toISOString(),
    }

    setState((prev) => {
      const exists = prev.threads.some((t) => t.participantId === participantId)
      const nextThreads = exists
        ? prev.threads.map((t) =>
            t.participantId === participantId
              ? { ...t, messages: [...t.messages, newMsg], unreadCount: 0 }
              : t
          )
        : [
            {
              id: `t_${Date.now()}`,
              participantId,
              messages: [newMsg],
              unreadCount: 0,
            },
            ...prev.threads,
          ]
      return { ...prev, threads: nextThreads }
    })
  }

  const markThreadRead = (threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId ? { ...t, unreadCount: 0 } : t
      ),
    }))
  }

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  }

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState({
      currentUserId: state.currentUserId,
      users: INITIAL_USERS,
      accounts: DEFAULT_ACCOUNTS,
      posts: INITIAL_POSTS,
      stories: INITIAL_STORIES,
      threads: INITIAL_THREADS,
      notifications: INITIAL_NOTIFICATIONS,
      theme: state.theme,
    })
    toast.success('Demo data restored')
  }

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  )

  const unreadMessagesCount = useMemo(
    () => state.threads.reduce((acc, t) => acc + t.unreadCount, 0),
    [state.threads]
  )

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users: state.users,
        posts: state.posts,
        stories: state.stories,
        threads: state.threads,
        notifications: state.notifications,
        unreadNotificationsCount,
        unreadMessagesCount,
        theme: state.theme,
        toggleTheme,
        login,
        signup,
        logout,
        switchAccount,
        getUserById,
        toggleLike,
        toggleSave,
        addComment,
        createPost,
        deletePost,
        toggleFollow,
        updateProfile,
        markStoryViewed,
        sendMessage,
        markThreadRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return ctx
}
