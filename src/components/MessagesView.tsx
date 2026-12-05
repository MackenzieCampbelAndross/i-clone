import React, { useState } from 'react'
import { MessageCircle, Send } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cn, formatRelativeTime } from '../lib/utils'
import { Avatar } from './Avatar'

export function MessagesView() {
  const {
    currentUser,
    users,
    threads,
    getUserById,
    sendMessage,
    markThreadRead,
  } = useApp()

  const [selectedParticipantId, setSelectedParticipantId] = useState<string>(
    threads[0]?.participantId ?? ''
  )
  const [draft, setDraft] = useState('')

  if (!currentUser) return null

  const activeThread = threads.find(
    (t) => t.participantId === selectedParticipantId
  )
  const activeParticipant = selectedParticipantId
    ? getUserById(selectedParticipantId)
    : undefined

  const otherUsers = users.filter((u) => u.id !== currentUser.id)

  const handleSelectThread = (participantId: string, threadId?: string) => {
    setSelectedParticipantId(participantId)
    if (threadId) markThreadRead(threadId)
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedParticipantId || !draft.trim()) return
    sendMessage(selectedParticipantId, draft)
    setDraft('')
  }

  return (
    <div className="max-w-[935px] mx-auto px-4 py-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 md:grid-cols-[300px_1fr] h-[calc(100vh-140px)] min-h-[480px]">
        {/* Left Conversations List */}
        <div className="border-b md:border-b-0 md:border-r border-[var(--border)] flex flex-col overflow-hidden">
          <div className="px-4 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
            <h1 className="text-base font-bold">{currentUser.username}</h1>
            <span className="text-xs text-[var(--muted)]">Messages</span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)]/50">
            {otherUsers.map((user) => {
              const thread = threads.find((t) => t.participantId === user.id)
              const lastMsg = thread?.messages[thread.messages.length - 1]
              const isSelected = selectedParticipantId === user.id

              return (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => handleSelectThread(user.id, thread?.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[var(--surface-hover)] transition-colors cursor-pointer',
                    isSelected && 'bg-[var(--surface-subtle)]'
                  )}
                >
                  <Avatar src={user.avatar} alt={user.username} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold truncate">
                        {user.username}
                      </span>
                      {lastMsg && (
                        <span className="text-[11px] text-[var(--muted)] flex-shrink-0">
                          {formatRelativeTime(lastMsg.createdAt)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--muted)] truncate mt-0.5">
                      {lastMsg ? lastMsg.text : 'Start a conversation'}
                    </p>
                  </div>
                  {thread && thread.unreadCount > 0 && (
                    <span className="size-2 rounded-full bg-[var(--accent)] flex-shrink-0" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Chat Pane */}
        <div className="flex flex-col h-full overflow-hidden">
          {activeParticipant ? (
            <>
              <div className="px-4 py-3 border-b border-[var(--border)] flex items-center gap-3">
                <Avatar
                  src={activeParticipant.avatar}
                  alt={activeParticipant.username}
                  size="sm"
                />
                <div>
                  <p className="text-sm font-semibold">
                    {activeParticipant.fullName}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    @{activeParticipant.username}
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {!activeThread || activeThread.messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-[var(--muted)]">
                    <MessageCircle className="size-10 mb-2 opacity-60" aria-hidden="true" />
                    <p className="text-sm font-medium text-[var(--fg)]">
                      Say hello to {activeParticipant.fullName}
                    </p>
                    <p className="text-xs mt-1">
                      Messages are stored locally in your browser.
                    </p>
                  </div>
                ) : (
                  activeThread.messages.map((msg) => {
                    const isMine = msg.senderId === currentUser.id
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          'flex flex-col max-w-[75%]',
                          isMine ? 'ml-auto items-end' : 'mr-auto items-start'
                        )}
                      >
                        <div
                          className={cn(
                            'rounded-2xl px-3.5 py-2 text-sm leading-snug',
                            isMine
                              ? 'bg-[var(--accent)] text-white'
                              : 'bg-[var(--surface-subtle)] text-[var(--fg)]'
                          )}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[10px] text-[var(--muted)] mt-1 px-1">
                          {formatRelativeTime(msg.createdAt)}
                        </span>
                      </div>
                    )
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-3 border-t border-[var(--border)] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Message..."
                  aria-label="Write a message"
                  className="flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send message"
                  className="p-2.5 rounded-full bg-[var(--accent)] text-white disabled:opacity-40 hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <MessageCircle className="size-12 text-[var(--muted)] mb-3" aria-hidden="true" />
              <p className="text-base font-semibold">Your Messages</p>
              <p className="text-xs text-[var(--muted)] mt-1">
                Select a conversation on the left to start chatting.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
