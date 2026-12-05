export interface User {
  id: string
  username: string
  fullName: string
  avatar: string
  bio: string
  website?: string
  verified?: boolean
  followersCount: number
  followingCount: number
  isFollowing?: boolean
}

export interface DummyCredential {
  username: string
  password: string
  label: string
  userId: string
}

export interface Comment {
  id: string
  userId: string
  username: string
  avatar: string
  text: string
  createdAt: string
}

export type PhotoFilter = 'none' | 'clarendon' | 'gingham' | 'moon' | 'lark'

export interface Post {
  id: string
  userId: string
  imageUrl: string
  caption: string
  location?: string
  category?: 'Photography' | 'Architecture' | 'Travel' | 'Design'
  filter?: PhotoFilter
  likes: string[] // array of userIds
  savedBy: string[] // array of userIds
  comments: Comment[]
  createdAt: string
}

export interface StorySlide {
  id: string
  imageUrl: string
  caption?: string
  createdAt: string
}

export interface Story {
  id: string
  userId: string
  slides: StorySlide[]
  viewedBy: string[]
}

export interface DirectMessage {
  id: string
  senderId: string
  text: string
  createdAt: string
}

export interface MessageThread {
  id: string
  participantId: string
  messages: DirectMessage[]
  unreadCount: number
}

export interface NotificationItem {
  id: string
  type: 'like' | 'comment' | 'follow'
  actorId: string
  postId?: string
  text: string
  createdAt: string
  read: boolean
}

export type NavTab = 'home' | 'explore' | 'messages' | 'profile'
