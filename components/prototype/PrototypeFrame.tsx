'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

interface PrototypeFrameProps {
  html: string
  appName: string
}

type ViewMode = 'phone' | 'full'

export function PrototypeFrame({ html, appName }: PrototypeFrameProps) {
  const [mode, setMode] = useState<ViewMode>('phone')

  return (
    <div className="space-y-4">
      {/* Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMode('phone')}
          className={cn(
            'px-3 py-1.5 text-sm rounded-lg font-medium transition-colors',
            mode === 'phone'
              ? 'bg-brand-primary text-white'
              : 'bg-muted text-text-secondary hover:text-text-primary'
          )}
        >
          Phone
        </button>
        <button
          onClick={() => setMode('full')}
          className={cn(
            'px-3 py-1.5 text-sm rounded-lg font-medium transition-colors',
            mode === 'full'
              ? 'bg-brand-primary text-white'
              : 'bg-muted text-text-secondary hover:text-text-primary'
          )}
        >
          Full width
        </button>
        <span className="ml-auto text-xs text-text-muted font-mono">{appName}</span>
      </div>

      {mode === 'phone' ? (
        <div className="flex justify-center py-4">
          {/* iPhone-style phone frame */}
          <div className="relative" style={{ width: 393, height: 852 }}>
            {/* Outer bezel */}
            <div
              className="absolute inset-0 rounded-[48px] bg-[#1A1714] shadow-2xl pointer-events-none"
              aria-hidden="true"
            />
            {/* Dynamic island notch */}
            <div
              className="absolute top-[16px] left-1/2 -translate-x-1/2 w-24 h-8 bg-[#1A1714] rounded-full z-10 pointer-events-none"
              aria-hidden="true"
            />
            {/* Screen area */}
            <div className="absolute inset-[10px] rounded-[40px] overflow-hidden bg-white">
              <iframe
                title={`${appName} prototype — phone view`}
                srcDoc={html}
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-full border-none"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-muted border-b border-border">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex-1 mx-4 bg-surface border border-border rounded-md px-3 py-1 text-xs text-text-muted text-center">
              {appName.toLowerCase().replace(/\s+/g, '-')}.app
            </div>
          </div>
          <iframe
            title={`${appName} prototype — full view`}
            srcDoc={html}
            sandbox="allow-scripts allow-same-origin"
            className="w-full border-none bg-white"
            style={{ height: '80vh' }}
          />
        </div>
      )}
    </div>
  )
}
