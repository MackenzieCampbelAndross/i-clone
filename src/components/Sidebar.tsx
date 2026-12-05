import { useState } from 'react'
import {
  Compass,
  Heart,
  Home,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  PlusSquare,
  RotateCcw,
  Search,
  Sun,
  Users,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn } from '../lib/utils'
import type { NavTab } from '../types/instagram'
import { Avatar } from './Avatar'
import { InstagramGlyph, InstagramWordmark } from './InstagramLogo'

interface SidebarProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  onOpenSearch: () => void
  onOpenNotifications: () => void
  onOpenCreate: () => void
  searchOpen: boolean
  notificationsOpen: boolean
}

export function Sidebar({
  activeTab,
  onSelectTab,
  onOpenSearch,
  onOpenNotifications,
  onOpenCreate,
  searchOpen,
  notificationsOpen,
}: SidebarProps) {
  const {
    currentUser,
    users,
    unreadMessagesCount,
    unreadNotificationsCount,
    theme,
    toggleTheme,
    logout,
    switchAccount,
    resetDemoData,
  } = useApp()

  const [moreOpen, setMoreOpen] = useState(false)
  const [switcherOpen, setSwitcherOpen] = useState(false)

  if (!currentUser) return null

  const navItems: {
    id: string
    label: string
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
    active: boolean
    badge?: number
    onClick: () => void
  }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      active: activeTab === 'home' && !searchOpen && !notificationsOpen,
      onClick: () => onSelectTab('home'),
    },
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      active: searchOpen,
      onClick: onOpenSearch,
    },
    {
      id: 'explore',
      label: 'Explore',
      icon: Compass,
      active: activeTab === 'explore' && !searchOpen && !notificationsOpen,
      onClick: () => onSelectTab('explore'),
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageCircle,
      active: activeTab === 'messages' && !searchOpen && !notificationsOpen,
      badge: unreadMessagesCount,
      onClick: () => onSelectTab('messages'),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Heart,
      active: notificationsOpen,
      badge: unreadNotificationsCount,
      onClick: onOpenNotifications,
    },
    {
      id: 'create',
      label: 'Create',
      icon: PlusSquare,
      active: false,
      onClick: onOpenCreate,
    },
  ]

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-30 w-[72px] xl:w-[244px] border-r border-[var(--border)] bg-[var(--surface)] px-3 py-6 justify-between">
        <div>
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 px-3 py-2 mb-6 rounded-xl hover:bg-[var(--surface-hover)] transition-colors cursor-pointer w-full text-left"
            aria-label="Instagram Home"
          >
            <InstagramGlyph className="size-6 flex-shrink-0 xl:hidden" />
            <InstagramWordmark className="hidden xl:inline-flex text-2xl" />
          </button>

          <nav aria-label="Primary navigation" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={cn(
                    'w-full flex items-center gap-4 px-3 py-3 rounded-xl text-[15px] transition-colors cursor-pointer active:scale-[0.98]',
                    item.active
                      ? 'font-bold bg-[var(--surface-subtle)] text-[var(--fg)]'
                      : 'font-normal text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                  )}
                >
                  <span className="relative flex-shrink-0">
                    <Icon className="size-6" aria-hidden={true} />
                    {item.badge && item.badge > 0 ? (
                      <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--like)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                        {item.badge}
                      </span>
                    ) : null}
                  </span>
                  <span className="hidden xl:inline truncate">{item.label}</span>
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className={cn(
                'w-full flex items-center gap-4 px-3 py-2.5 rounded-xl text-[15px] transition-colors cursor-pointer active:scale-[0.98]',
                activeTab === 'profile' && !searchOpen && !notificationsOpen
                  ? 'font-bold bg-[var(--surface-subtle)] text-[var(--fg)]'
                  : 'font-normal text-[var(--fg)] hover:bg-[var(--surface-hover)]'
              )}
            >
              <Avatar
                src={currentUser.avatar}
                alt={currentUser.username}
                size="xs"
                className={cn(
                  'size-6',
                  activeTab === 'profile' && 'ring-2 ring-[var(--fg)]'
                )}
              />
              <span className="hidden xl:inline truncate">Profile</span>
            </button>
          </nav>
        </div>

        {/* More Menu */}
        <div className="relative">
          {moreOpen && (
            <div
              role="menu"
              className="absolute bottom-14 left-0 w-60 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl p-1.5 z-50"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleTheme()
                  setMoreOpen(false)
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-[var(--surface-hover)] cursor-pointer text-left"
              >
                {theme === 'dark' ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
                <span>{theme === 'dark' ? 'Light appearance' : 'Dark appearance'}</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => setSwitcherOpen((v) => !v)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-[var(--surface-hover)] cursor-pointer text-left"
              >
                <Users className="size-4" aria-hidden="true" />
                <span>Switch demo account</span>
              </button>

              {switcherOpen && (
                <div className="mx-2 my-1 rounded-lg bg-[var(--surface-subtle)] p-1 space-y-0.5">
                  {users.slice(0, 3).map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        switchAccount(u.id)
                        setMoreOpen(false)
                        setSwitcherOpen(false)
                      }}
                      className={cn(
                        'w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs hover:bg-[var(--surface-hover)] cursor-pointer text-left',
                        u.id === currentUser.id && 'font-semibold text-[var(--accent)]'
                      )}
                    >
                      <Avatar src={u.avatar} alt={u.username} size="xs" />
                      <span className="truncate">@{u.username}</span>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  resetDemoData()
                  setMoreOpen(false)
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-[var(--surface-hover)] cursor-pointer text-left"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>Reset demo data</span>
              </button>

              <div className="my-1 h-px bg-[var(--border)]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMoreOpen(false)
                  logout()
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--like)] hover:bg-[var(--surface-hover)] cursor-pointer text-left font-medium"
              >
                <LogOut className="size-4" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-[15px] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            <Menu className="size-6 flex-shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">More</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 h-14 px-4 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="cursor-pointer"
          aria-label="Instagram Home"
        >
          <InstagramWordmark className="text-xl" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="p-2 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <Search className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative p-2 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <Heart className="size-5" aria-hidden="true" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-[var(--like)]" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="size-5" aria-hidden="true" />
            ) : (
              <Moon className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md flex items-center justify-around px-2"
      >
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          aria-label="Home"
          className="p-2.5 cursor-pointer"
        >
          <Home
            className={cn('size-6', activeTab === 'home' && 'stroke-[2.5]')}
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          aria-label="Explore"
          className="p-2.5 cursor-pointer"
        >
          <Compass
            className={cn('size-6', activeTab === 'explore' && 'stroke-[2.5]')}
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={onOpenCreate}
          aria-label="Create post"
          className="p-2.5 cursor-pointer"
        >
          <PlusSquare className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('messages')}
          aria-label="Messages"
          className="relative p-2.5 cursor-pointer"
        >
          <MessageCircle
            className={cn('size-6', activeTab === 'messages' && 'stroke-[2.5]')}
            aria-hidden="true"
          />
          {unreadMessagesCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--like)] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
              {unreadMessagesCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          aria-label="Profile"
          className="p-2 cursor-pointer"
        >
          <Avatar
            src={currentUser.avatar}
            alt={currentUser.username}
            size="xs"
            className={cn(
              'size-6',
              activeTab === 'profile' && 'ring-2 ring-[var(--fg)]'
            )}
          />
        </button>
      </nav>
    </>
  )
}
