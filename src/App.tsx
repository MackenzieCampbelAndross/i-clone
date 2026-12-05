import { useState } from 'react'
import { Toaster } from 'sonner'
import { CreatePostModal } from './components/CreatePostModal'
import { NotificationsDrawer, SearchDrawer } from './components/Drawers'
import { ExploreView } from './components/ExploreView'
import { LoginView } from './components/LoginView'
import { MessagesView } from './components/MessagesView'
import { PostCard } from './components/PostCard'
import { PostDetailModal } from './components/PostDetailModal'
import { ProfileView } from './components/ProfileView'
import { Sidebar } from './components/Sidebar'
import { StoriesBar } from './components/StoriesBar'
import { StoryViewerModal } from './components/StoryViewerModal'
import { SuggestionsPanel } from './components/SuggestionsPanel'
import { AppProvider, useApp } from './context/AppContext'
import type { NavTab } from './types/instagram'

function MainShell() {
  const { currentUser, posts, theme } = useApp()

  const [activeTab, setActiveTab] = useState<NavTab>('home')
  const [profileUserId, setProfileUserId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null)
  const [activePostId, setActivePostId] = useState<string | null>(null)

  if (!currentUser) {
    return (
      <>
        <LoginView />
        <Toaster position="bottom-right" theme={theme} richColors />
      </>
    )
  }

  const handleSelectTab = (tab: NavTab) => {
    setSearchOpen(false)
    setNotificationsOpen(false)
    if (tab === 'profile') {
      setProfileUserId(currentUser.id)
    }
    setActiveTab(tab)
  }

  const handleSelectUser = (userId: string) => {
    setProfileUserId(userId)
    setActiveTab('profile')
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] pb-16 md:pb-0">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenSearch={() => {
          setNotificationsOpen(false)
          setSearchOpen((v) => !v)
        }}
        onOpenNotifications={() => {
          setSearchOpen(false)
          setNotificationsOpen((v) => !v)
        }}
        onOpenCreate={() => setCreateOpen(true)}
        searchOpen={searchOpen}
        notificationsOpen={notificationsOpen}
      />

      <main className="md:pl-[72px] xl:pl-[244px]">
        {activeTab === 'home' && (
          <div className="max-w-[880px] mx-auto px-4 py-6 flex justify-center gap-10">
            <div className="w-full max-w-[490px]">
              <StoriesBar onOpenStory={(id) => setActiveStoryId(id)} />
              <div className="space-y-5">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onOpenDetail={(id) => setActivePostId(id)}
                    onSelectUser={handleSelectUser}
                  />
                ))}
              </div>
            </div>

            <SuggestionsPanel onSelectUser={handleSelectUser} />
          </div>
        )}

        {activeTab === 'explore' && (
          <ExploreView onOpenDetail={(id) => setActivePostId(id)} />
        )}

        {activeTab === 'messages' && <MessagesView />}

        {activeTab === 'profile' && (
          <ProfileView
            profileUserId={profileUserId ?? currentUser.id}
            onOpenDetail={(id) => setActivePostId(id)}
            onOpenMessages={() => handleSelectTab('messages')}
          />
        )}
      </main>

      <SearchDrawer
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectUser={handleSelectUser}
      />

      <NotificationsDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onSelectUser={handleSelectUser}
        onOpenPost={(id) => setActivePostId(id)}
      />

      <CreatePostModal open={createOpen} onClose={() => setCreateOpen(false)} />

      <StoryViewerModal
        storyId={activeStoryId}
        onClose={() => setActiveStoryId(null)}
        onChangeStory={(id) => setActiveStoryId(id)}
      />

      <PostDetailModal
        postId={activePostId}
        onClose={() => setActivePostId(null)}
        onSelectUser={handleSelectUser}
      />

      <Toaster position="bottom-right" theme={theme} richColors />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  )
}
