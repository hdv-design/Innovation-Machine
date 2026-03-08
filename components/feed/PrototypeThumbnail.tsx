'use client'

import { cn } from '@/lib/utils/cn'

interface PrototypeThumbnailProps {
  html: string
  appName: string
  className?: string
}

export function PrototypeThumbnail({ html, appName, className }: PrototypeThumbnailProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-t-2xl',
        'aspect-[4/3]',
        className
      )}
    >
      {/* Scaled-down iframe preview */}
      <div
        className="absolute inset-0 origin-top-left pointer-events-none"
        style={{
          width: '400%',
          height: '400%',
          transform: 'scale(0.25)',
        }}
      >
        <iframe
          title={`${appName} preview`}
          srcDoc={html}
          sandbox="allow-same-origin"
          className="w-full h-full border-none"
          tabIndex={-1}
          loading="lazy"
        />
      </div>
      {/* Glass reflection highlight at top */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.06] to-transparent pointer-events-none" />
      {/* Hover overlay with iridescent tint */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {/* Bottom edge blend into card body */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}
