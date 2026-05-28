'use client'

import { useState } from 'react'
import { Sticker } from '@/lib/supabase'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Rnd = require('react-rnd').Rnd as any

interface StickerCanvasProps {
  stickers: Sticker[]
  setStickers: (stickers: Sticker[]) => void
  isPreview?: boolean
}

export default function StickerCanvas({ stickers, setStickers, isPreview = false }: StickerCanvasProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const updateSticker = (idx: number, updates: Partial<Sticker>) => {
    setStickers(stickers.map((s, i) => i === idx ? { ...s, ...updates } : s))
  }

  const deleteSticker = (idx: number) => {
    setStickers(stickers.filter((_, i) => i !== idx))
    setHoveredId(null)
  }

 const renderContent = (sticker: Sticker) => {
  if (sticker.src) {
    return (
      <img
        src={sticker.src}
        alt={sticker.name || ''}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          imageRendering: sticker.type === 'minecraft' ? 'pixelated' : 'auto',
          filter: !sticker.noBg ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
          borderRadius: !sticker.noBg ? '8px' : '0px',
          padding: !sticker.noBg ? '2px' : '0px',
        }}
        draggable={false}
      />
    )
  }
  return (
    <span style={{ fontSize: sticker.size ? sticker.size * 0.7 : 32, lineHeight: 1 }}>
      {sticker.emoji}
    </span>
  )
}
  return (
    <div className="relative w-full h-72 border-2 border-dashed border-purple-300 rounded-xl bg-white/70 overflow-hidden">
      {!isPreview && (
        <p className="absolute top-2 left-3 text-xs text-gray-400 pointer-events-none z-0">
          Drag to move · Drag corners to resize · Hover to delete ✨
        </p>
      )}

      {stickers.map((sticker, idx) => (
        <Rnd
          key={idx}
          default={{
            x: sticker.x ?? 50,
            y: sticker.y ?? 50,
            width: sticker.size ?? 64,
            height: sticker.size ?? 64,
          }}
          minWidth={24}
          minHeight={24}
          maxWidth={150}
          maxHeight={150}
          lockAspectRatio
          disableDragging={isPreview}
          enableResizing={!isPreview ? {
            top: false, right: false, bottom: false, left: false,
            topRight: false, bottomRight: true, bottomLeft: false, topLeft: false,
          } : false}
          bounds="parent"
          onDragStop={(_e: any, d: any) => updateSticker(idx, { x: d.x, y: d.y })}
          onResizeStop={(_e: any, _dir: any, ref: any, _delta: any, pos: any) => {
            updateSticker(idx, { size: parseInt(ref.style.width), x: pos.x, y: pos.y })
          }}
          style={{ zIndex: hoveredId === idx ? 10 : 1 }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
            onMouseEnter={() => !isPreview && setHoveredId(idx)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {renderContent(sticker)}

            {/* Delete button - shows on hover */}
            {hoveredId === idx && !isPreview && (
              <button
                onMouseDown={(e) => {
                  e.stopPropagation()
                  deleteSticker(idx)
                }}
                className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 text-white rounded-full text-sm font-bold flex items-center justify-center hover:bg-red-600 shadow-lg z-20 cursor-pointer"
                title="Delete sticker"
              >
                ×
              </button>
            )}

            {/* Resize hint */}
            {hoveredId === idx && !isPreview && (
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-purple-400 rounded-sm opacity-70 pointer-events-none" />
            )}
          </div>
        </Rnd>
      ))}

      {stickers.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-2">
          <span className="text-4xl">🎨</span>
          <span className="text-sm">Click stickers below to add them here</span>
        </div>
      )}
    </div>
  )
}