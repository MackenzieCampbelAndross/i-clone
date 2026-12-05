import type {
  DummyCredential,
  MessageThread,
  NotificationItem,
  Post,
  Story,
  User,
} from '../types/instagram'

export const DUMMY_CREDENTIALS: DummyCredential[] = [
  {
    username: 'alex.rivera',
    password: 'password123',
    label: 'Alex Rivera (Photographer)',
    userId: 'u1',
  },
  {
    username: 'maya.lin',
    password: 'password123',
    label: 'Maya Lin (Architect)',
    userId: 'u2',
  },
  {
    username: 'studio.kuro',
    password: 'password123',
    label: 'Studio Kuro (Design)',
    userId: 'u3',
  },
]

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    username: 'alex.rivera',
    fullName: 'Alex Rivera',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    bio: 'Street & architectural photography. Chasing golden hour across Tokyo and Lisbon.',
    website: 'alexrivera.photo',
    verified: true,
    followersCount: 14820,
    followingCount: 412,
    isFollowing: false,
  },
  {
    id: 'u2',
    username: 'maya.lin',
    fullName: 'Maya Lin',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    bio: 'Minimalist spaces, brutalist concrete, and morning matcha.',
    website: 'mayalin.studio',
    verified: true,
    followersCount: 28400,
    followingCount: 318,
    isFollowing: true,
  },
  {
    id: 'u3',
    username: 'studio.kuro',
    fullName: 'Studio Kuro',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    bio: 'Industrial design & analog objects. Kyoto / Berlin.',
    website: 'studiokuro.jp',
    verified: false,
    followersCount: 9340,
    followingCount: 195,
    isFollowing: true,
  },
  {
    id: 'u4',
    username: 'elena.roams',
    fullName: 'Elena Vance',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80',
    bio: 'Mountain trails, alpine lakes, and 35mm film.',
    verified: false,
    followersCount: 6120,
    followingCount: 520,
    isFollowing: true,
  },
  {
    id: 'u5',
    username: 'mateo.cooks',
    fullName: 'Mateo Silva',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    bio: 'Sourdough, seasonal markets, and slow Sundays.',
    verified: false,
    followersCount: 4290,
    followingCount: 284,
    isFollowing: false,
  },
  {
    id: 'u6',
    username: 'noah.frames',
    fullName: 'Noah Takahashi',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&q=80',
    bio: 'Cinematography & neon rain.',
    verified: true,
    followersCount: 41200,
    followingCount: 164,
    isFollowing: false,
  },
]

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString()

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u2',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1080&q=80',
    caption:
      'Morning light cutting across the courtyard concrete. Quietest hour of the day before the studio wakes up.',
    location: 'Kyoto, Japan',
    category: 'Architecture',
    filter: 'none',
    likes: ['u1', 'u3', 'u4'],
    savedBy: ['u1'],
    comments: [
      {
        id: 'c1',
        userId: 'u1',
        username: 'alex.rivera',
        avatar: INITIAL_USERS[0].avatar,
        text: 'The shadow geometry on that wall is unreal.',
        createdAt: hoursAgo(1.5),
      },
      {
        id: 'c2',
        userId: 'u3',
        username: 'studio.kuro',
        avatar: INITIAL_USERS[2].avatar,
        text: 'Need to visit this space next month!',
        createdAt: hoursAgo(1),
      },
    ],
    createdAt: hoursAgo(2),
  },
  {
    id: 'p2',
    userId: 'u4',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1080&q=80',
    caption:
      'Above the cloud line at 5:40 AM. Worth every steep switchback in the dark.',
    location: 'Dolomites, Italy',
    category: 'Travel',
    filter: 'lark',
    likes: ['u1', 'u2', 'u5', 'u6'],
    savedBy: [],
    comments: [
      {
        id: 'c3',
        userId: 'u5',
        username: 'mateo.cooks',
        avatar: INITIAL_USERS[4].avatar,
        text: 'Pure magic. What focal length did you shoot this on?',
        createdAt: hoursAgo(4),
      },
    ],
    createdAt: hoursAgo(5),
  },
  {
    id: 'p3',
    userId: 'u3',
    imageUrl:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1080&q=80',
    caption:
      'Prototype 04 — brushed aluminum desk lamp with warm 2700K diffused glow. Testing tolerances this week.',
    location: 'Berlin, Germany',
    category: 'Design',
    filter: 'none',
    likes: ['u2', 'u6'],
    savedBy: ['u1', 'u2'],
    comments: [],
    createdAt: hoursAgo(9),
  },
  {
    id: 'p4',
    userId: 'u1',
    imageUrl:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1080&q=80',
    caption:
      'Cold air, clear skies, and a tripod that barely survived the wind.',
    location: 'Reykjavik, Iceland',
    category: 'Photography',
    filter: 'clarendon',
    likes: ['u2', 'u3', 'u4', 'u5'],
    savedBy: ['u4'],
    comments: [
      {
        id: 'c4',
        userId: 'u2',
        username: 'maya.lin',
        avatar: INITIAL_USERS[1].avatar,
        text: 'Those star trails are razor sharp.',
        createdAt: hoursAgo(12),
      },
    ],
    createdAt: hoursAgo(14),
  },
  {
    id: 'p5',
    userId: 'u6',
    imageUrl:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1080&q=80',
    caption:
      'Rain-slicked asphalt and neon reflections in Shinjuku. Shot wide open at f/1.4.',
    location: 'Tokyo, Japan',
    category: 'Photography',
    filter: 'none',
    likes: ['u1', 'u3', 'u4'],
    savedBy: [],
    comments: [],
    createdAt: hoursAgo(22),
  },
  {
    id: 'p6',
    userId: 'u5',
    imageUrl:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1080&q=80',
    caption:
      '78% hydration country loaf fresh out of the Dutch oven. That blistered crust never gets old.',
    location: 'Lisbon, Portugal',
    category: 'Design',
    filter: 'gingham',
    likes: ['u1', 'u2'],
    savedBy: ['u1'],
    comments: [],
    createdAt: hoursAgo(30),
  },
]

export const INITIAL_STORIES: Story[] = [
  {
    id: 's1',
    userId: 'u2',
    viewedBy: [],
    slides: [
      {
        id: 'sl1',
        imageUrl:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
        caption: 'Site walkthrough — natural oak & lime plaster',
        createdAt: hoursAgo(2),
      },
      {
        id: 'sl2',
        imageUrl:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
        caption: 'Afternoon shadows on the travertine',
        createdAt: hoursAgo(1),
      },
    ],
  },
  {
    id: 's2',
    userId: 'u3',
    viewedBy: [],
    slides: [
      {
        id: 'sl3',
        imageUrl:
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
        caption: 'New studio chair mockup',
        createdAt: hoursAgo(3),
      },
    ],
  },
  {
    id: 's3',
    userId: 'u4',
    viewedBy: [],
    slides: [
      {
        id: 'sl4',
        imageUrl:
          'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
        caption: 'Fog rolling through the valley',
        createdAt: hoursAgo(4),
      },
    ],
  },
  {
    id: 's4',
    userId: 'u6',
    viewedBy: ['u1'],
    slides: [
      {
        id: 'sl5',
        imageUrl:
          'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=900&q=80',
        caption: 'Midnight cityscapes',
        createdAt: hoursAgo(6),
      },
    ],
  },
  {
    id: 's5',
    userId: 'u5',
    viewedBy: [],
    slides: [
      {
        id: 'sl6',
        imageUrl:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
        caption: 'Morning espresso dial-in',
        createdAt: hoursAgo(5),
      },
    ],
  },
]

export const INITIAL_THREADS: MessageThread[] = [
  {
    id: 't1',
    participantId: 'u2',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        senderId: 'u2',
        text: 'Hey! Are you still in Kyoto this weekend?',
        createdAt: hoursAgo(3),
      },
      {
        id: 'm2',
        senderId: 'u1',
        text: 'Yes! Staying near Higashiyama until Sunday.',
        createdAt: hoursAgo(2.5),
      },
      {
        id: 'm3',
        senderId: 'u2',
        text: 'Let’s grab coffee at Weekenders tomorrow morning.',
        createdAt: hoursAgo(0.4),
      },
    ],
  },
  {
    id: 't2',
    participantId: 'u3',
    unreadCount: 0,
    messages: [
      {
        id: 'm4',
        senderId: 'u1',
        text: 'The new lamp prototype looks super clean.',
        createdAt: hoursAgo(10),
      },
      {
        id: 'm5',
        senderId: 'u3',
        text: 'Thank you! Sending over the studio shots soon.',
        createdAt: hoursAgo(9.5),
      },
    ],
  },
]

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    type: 'like',
    actorId: 'u2',
    postId: 'p4',
    text: 'liked your photo.',
    createdAt: hoursAgo(1),
    read: false,
  },
  {
    id: 'n2',
    type: 'comment',
    actorId: 'u4',
    postId: 'p4',
    text: 'commented: "Incredible night sky!"',
    createdAt: hoursAgo(3),
    read: false,
  },
  {
    id: 'n3',
    type: 'follow',
    actorId: 'u5',
    text: 'started following you.',
    createdAt: hoursAgo(8),
    read: true,
  },
]

export const PRESET_CREATE_IMAGES = [
  {
    label: 'Golden Coast',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1080&q=80',
  },
  {
    label: 'Minimal Interior',
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1080&q=80',
  },
  {
    label: 'Alpine Peak',
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1080&q=80',
  },
  {
    label: 'Coffee Ritual',
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1080&q=80',
  },
]
