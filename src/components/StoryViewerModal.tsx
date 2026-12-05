import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Send, X } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '../context/AppContext'
import { formatRelativeTime } from '../lib/utils'
import { Avatar } from './Avatar'

interface StoryViewerModalProps {
  storyId: string | null
  onClose: () => void
  onChangeStory: (storyId: string) => void
}

export function StoryViewerModal({
  storyId,
  onClose,
  onChangeStory,
}: StoryViewerModalProps) {
  const { stories, getUserById, markStoryViewed, sendMessage } = useApp()
  const [slideIndex, setSlideIndex] = useState(0)
  const [reply, setReply] = useState('')

  const storyIndex = stories.findIndex((s) => s.id === storyId)
  const story = storyIndex >= 0 ? stories[storyIndex] : null
  const author = story ? getUserById(story.userId) : null

  useEffect(() => {
    setSlideIndex(0)
    if (story) {
      markStoryViewed(story.id)
    }
  }, [storyId])

  useEffect(() => {
    if (!story) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  if (!story || !author) return null

  const currentSlide = story.slides[slideIndex] ?? story.slides[0]

  const handleNext = () => {
    if (slideIndex < story.slides.length - 1) {
      setSlideIndex((i) => i + 1)
    } else if (storyIndex < stories.length - 1) {
      onChangeStory(stories[storyIndex + 1].id)
    } else {
      onClose()
    }
  }

  const handlePrev = () => {
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1)
    } else if (storyIndex > 0) {
      onChangeStory(stories[storyIndex - 1].id)
    }
  }

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reply.trim()) return
    sendMessage(author.id, `Replied to your story: "${reply.trim()}"`)
    setReply('')
    toast.success(`Sent reply to @${author.username}`)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Story from ${author.username}`}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close story"
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 cursor-pointer"
      >
        <X className="size-6" aria-hidden="true" />
      </button>

      <div className="relative w-full max-w-[400px] h-[82vh] max-h-[720px] rounded-2xl overflow-hidden bg-neutral-900 shadow-2xl flex flex-col">
        {/* Progress bars */}
        <div className="absolute top-0 left-0 right-0 z-20 p-3 bg-gradient-to-b from-black/70 to-transparent">
          <div className="flex gap-1 mb-2.5">
            {story.slides.map((sl, idx) => (
              <div
                key={sl.id}
                className="h-0.5 flex-1 rounded-full bg-white/30 overflow-hidden"
              >
                <div
                  className={`h-full bg-white transition-all duration-300 ${
                    idx <= slideIndex ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2.5 text-white">
            <Avatar src={author.avatar} alt={author.username} size="sm" />
            <span className="text-sm font-semibold">{author.username}</span>
            <span className="text-xs text-white/70">
              {formatRelativeTime(currentSlide.createdAt)}
            </span>
          </div>
        </div>

        {/* Image */}
        <img
          src={currentSlide.imageUrl}
          alt={currentSlide.caption ?? `Story by ${author.username}`}
          className="w-full h-full object-cover select-none"
        />

        {/* Tap zones */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous story"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 cursor-pointer"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next story"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 cursor-pointer"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>

        {/* Caption & Reply */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          {currentSlide.caption && (
            <p className="text-sm text-white mb-3 text-center">
              {currentSlide.caption}
            </p>
          )}
          <form onSubmit={handleSendReply} className="flex items-center gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder={`Reply to ${author.username}...`}
              className="flex-1 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              aria-label="Send reply"
              className="p-2 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
