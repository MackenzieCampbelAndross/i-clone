import React, { useEffect, useRef, useState } from 'react'
import { ImagePlus, MapPin, Upload, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PRESET_CREATE_IMAGES } from '../data/mockData'
import { cn } from '../lib/utils'
import type { PhotoFilter } from '../types/instagram'
import { FILTER_CSS } from './PostCard'

interface CreatePostModalProps {
  open: boolean
  onClose: () => void
}

const FILTERS: { id: PhotoFilter; label: string }[] = [
  { id: 'none', label: 'Original' },
  { id: 'clarendon', label: 'Clarendon' },
  { id: 'gingham', label: 'Gingham' },
  { id: 'moon', label: 'Moon' },
  { id: 'lark', label: 'Lark' },
]

export function CreatePostModal({ open, onClose }: CreatePostModalProps) {
  const { createPost } = useApp()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [imageUrl, setImageUrl] = useState('')
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [filter, setFilter] = useState<PhotoFilter>('none')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!imageUrl) return
    createPost({ imageUrl, caption, location, filter })
    setImageUrl('')
    setCaption('')
    setLocation('')
    setFilter('none')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Create new post"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[760px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cancel"
            className="p-1 rounded-full hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <h2 className="text-sm font-semibold">Create new post</h2>
          <button
            type="button"
            disabled={!imageUrl}
            onClick={handleSubmit}
            className="text-sm font-semibold text-[var(--accent)] disabled:opacity-40 hover:text-[var(--accent-hover)] cursor-pointer"
          >
            Share
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr]">
          {/* Image Stage */}
          <div className="bg-[var(--surface-subtle)] min-h-[320px] md:min-h-[420px] flex flex-col items-center justify-center p-4 relative">
            {imageUrl ? (
              <div className="w-full h-full flex flex-col items-center">
                <img
                  src={imageUrl}
                  alt="Post preview"
                  className={cn(
                    'w-full max-h-[340px] object-cover rounded-xl',
                    FILTER_CSS[filter]
                  )}
                />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="mt-3 text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] underline cursor-pointer"
                >
                  Choose a different photo
                </button>
              </div>
            ) : (
              <div className="text-center space-y-4 max-w-xs">
                <div className="mx-auto size-14 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                  <ImagePlus className="size-7 text-[var(--muted)]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium">Upload a photo from your device</p>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Or pick a curated sample below
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold px-4 py-2 cursor-pointer"
                >
                  <Upload className="size-3.5" aria-hidden="true" />
                  Select from computer
                </button>

                <div className="pt-2">
                  <p className="text-[11px] font-medium text-[var(--muted)] mb-2">
                    Quick presets
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {PRESET_CREATE_IMAGES.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setImageUrl(preset.url)}
                        title={preset.label}
                        className="aspect-square rounded-lg overflow-hidden border border-[var(--border)] hover:ring-2 hover:ring-[var(--accent)] cursor-pointer"
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Caption & Filter Controls */}
          <form onSubmit={handleSubmit} className="p-4 flex flex-col justify-between gap-4 border-t md:border-t-0 md:border-l border-[var(--border)]">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="create-caption"
                  className="block text-xs font-semibold text-[var(--muted)] mb-1.5"
                >
                  Caption
                </label>
                <textarea
                  id="create-caption"
                  rows={4}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write a caption..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-sm resize-none focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="create-location"
                  className="block text-xs font-semibold text-[var(--muted)] mb-1.5"
                >
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    className="size-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="create-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Add location (optional)"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[var(--muted)] mb-2">
                  Filter
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                        filter === f.id
                          ? 'bg-[var(--fg)] text-[var(--surface)] border-[var(--fg)]'
                          : 'bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:bg-[var(--surface-hover)]'
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!imageUrl}
              className="w-full rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 text-white font-semibold text-sm py-2.5 cursor-pointer"
            >
              Share post
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
