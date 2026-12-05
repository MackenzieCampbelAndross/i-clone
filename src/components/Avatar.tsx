import { cn } from '../lib/utils'

interface AvatarProps {
  src: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  hasStory?: boolean
  storyViewed?: boolean
  className?: string
}

const SIZE_MAP = {
  xs: 'size-6',
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-14',
  xl: 'size-20 sm:size-28',
}

const RING_PADDING_MAP = {
  xs: 'p-[1.5px]',
  sm: 'p-[2px]',
  md: 'p-[2px]',
  lg: 'p-[2.5px]',
  xl: 'p-[3px]',
}

export function Avatar({
  src,
  alt,
  size = 'md',
  hasStory = false,
  storyViewed = false,
  className,
}: AvatarProps) {
  const img = (
    <img
      src={src}
      alt={alt}
      className={cn(
        'rounded-full object-cover bg-[var(--surface-subtle)] flex-shrink-0',
        SIZE_MAP[size],
        hasStory && 'border-2 border-[var(--surface)]',
        !hasStory && className
      )}
    />
  )

  if (!hasStory) return img

  return (
    <span
      className={cn(
        'inline-flex rounded-full flex-shrink-0',
        RING_PADDING_MAP[size],
        storyViewed ? 'bg-[var(--border-strong)]' : 'story-ring',
        className
      )}
    >
      {img}
    </span>
  )
}
