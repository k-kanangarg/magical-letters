'use client'

import { useState } from 'react'
import { Sticker } from '@/lib/supabase'
import MC_TEXTURES_RAW from '@/lib/mc-textures.json'
import CUSTOM_STICKERS_RAW from '@/lib/stickers.json'

const MC_TEXTURES = MC_TEXTURES_RAW as { name: string; id: string; texture: string }[]
const CUSTOM_STICKERS = CUSTOM_STICKERS_RAW as { name: string; category: string; image: string }[]

interface StickerPickerProps {
  stickers: Sticker[]
  setStickers: (stickers: Sticker[]) => void
  theme: 'mixed' | 'minecraft' | 'lego' | 'glitter'
}

const MINECRAFT_GROUPS: Record<string, string[]> = {
  '🌸 Flowers': [
    'minecraft:dandelion', 'minecraft:poppy', 'minecraft:blue_orchid',
    'minecraft:allium', 'minecraft:red_tulip', 'minecraft:orange_tulip',
    'minecraft:white_tulip', 'minecraft:pink_tulip', 'minecraft:cornflower',
    'minecraft:wither_rose', 'minecraft:sunflower', 'minecraft:lilac',
    'minecraft:rose_bush', 'minecraft:peony', 'minecraft:torchflower',
  ],
  '🧱 Blocks': [
    'minecraft:grass_block', 'minecraft:dirt', 'minecraft:tnt',
    'minecraft:diamond_ore', 'minecraft:gold_block', 'minecraft:diamond_block',
    'minecraft:crafting_table', 'minecraft:bookshelf', 'minecraft:pumpkin',
    'minecraft:bee_nest',
  ],
  '⚔️ Items': [
    'minecraft:diamond', 'minecraft:emerald', 'minecraft:diamond_sword',
    'minecraft:iron_sword', 'minecraft:diamond_pickaxe', 'minecraft:bow',
    'minecraft:shield', 'minecraft:apple', 'minecraft:golden_apple',
    'minecraft:honeycomb', 'minecraft:heart_of_the_sea',
  ],
}

const GLITTER_STICKERS = [
  { name: 'Sparkle', emoji: '✨' },
  { name: 'Star', emoji: '⭐' },
  { name: 'Heart', emoji: '💖' },
  { name: 'Butterfly', emoji: '🦋' },
  { name: 'Moon', emoji: '🌙' },
  { name: 'Rainbow', emoji: '🌈' },
  { name: 'Crystal', emoji: '🔮' },
  { name: 'Ribbon', emoji: '🎀' },
  { name: 'Dizzy', emoji: '💫' },
  { name: 'Flower', emoji: '🌸' },
]

export default function StickerPicker({ stickers, setStickers, theme }: StickerPickerProps) {
  const [customCategory, setCustomCategory] = useState<string | null>(null)

  // Get unique categories from custom stickers
  const customCategories = [...new Set(CUSTOM_STICKERS.map(s => s.category))]
  const defaultCategory = customCategories[0] || null

  const activeCategory = customCategory || defaultCategory

  const addMCSticker = (id: string) => {
    const tex = MC_TEXTURES.find(t => t.id === id)
    if (!tex) return
    setStickers([...stickers, {
      emoji: '',
      src: tex.texture,
      name: tex.name,
      x: Math.random() * 150 + 20,
      y: Math.random() * 150 + 20,
      rotation: 0,
      size: 64,
      type: 'minecraft',
    }])
  }

  const addCustomSticker = (sticker: typeof CUSTOM_STICKERS[0]) => {
    // Use the image path directly from the JSON (cropped_stickers\sticker_0.png)
    // Convert to web path format
    const imagePath = sticker.image.replace(/\\/g, '/').replace('cropped_stickers/', '')
    const webPath = `/stickers/cropped_stickers/${imagePath}`
    
    setStickers([...stickers, {
      emoji: '',
      src: webPath,
      name: sticker.name,
      x: Math.random() * 150 + 20,
      y: Math.random() * 150 + 20,
      rotation: 0,
      size: 90,
      type: 'lego',
      noBg: true,
    }])
  }

  const addGlitterSticker = (emoji: string, name: string) => {
    setStickers([...stickers, {
      emoji,
      name,
      x: Math.random() * 150 + 20,
      y: Math.random() * 150 + 20,
      rotation: 0,
      size: 48,
      type: 'glitter',
    }])
  }

  return (
    <div className="space-y-6">

      {/* ⛏️ Minecraft */}
      {(theme === 'minecraft' || theme === 'mixed') && (
        <div>
          <p className="text-sm font-bold text-green-700 mb-3">⛏️ Minecraft</p>
          {Object.entries(MINECRAFT_GROUPS).map(([group, ids]) => (
            <div key={group} className="mb-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">{group}</p>
              <div className="grid grid-cols-8 gap-1.5">
                {ids.map(id => {
                  const tex = MC_TEXTURES.find(t => t.id === id)
                  if (!tex) return null
                  return (
                    <button
                      key={id}
                      type="button"
                      title={tex.name}
                      onClick={() => addMCSticker(id)}
                      className="group relative flex items-center justify-center p-1.5 rounded-xl hover:scale-110 transition-all duration-200"
                      style={{ background: '#f0fff4', border: '1.5px solid #c8f0d8' }}
                    >
                      <img
                        src={tex.texture}
                        alt={tex.name}
                        className="w-8 h-8 object-contain drop-shadow-sm"
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                        {tex.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🎨 Your Stickers */}
      {(theme === 'lego' || theme === 'mixed') && (
        <div>
          <p className="text-sm font-bold text-yellow-700 mb-3">🎨 Your Stickers</p>

          {/* Category tabs */}
          {customCategories.length > 1 && (
            <div className="flex gap-1.5 flex-wrap mb-4">
              {customCategories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCustomCategory(cat)}
                  className="text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-200"
                  style={{
                    background: activeCategory === cat ? '#f59e0b' : '#fff0f6',
                    color: activeCategory === cat ? 'white' : '#666',
                    border: `1.5px solid ${activeCategory === cat ? '#f59e0b' : '#ffd6e8'}`,
                    transform: activeCategory === cat ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Stickers grid */}
          {activeCategory && (
            <div className="grid grid-cols-4 gap-3">
              {CUSTOM_STICKERS.filter(s => s.category === activeCategory).map((sticker, idx) => (
                <button
                  key={`${sticker.name}-${idx}`}
                  type="button"
                  title={sticker.name}
                  onClick={() => addCustomSticker(sticker)}
                  className="group relative flex items-center justify-center p-2 rounded-xl transition-all duration-200 hover:scale-105"                  
                  style={{
                    background: '#fff0f6',
                    border: '2px solid #ffd6e8',
                    boxShadow: '0 2px 8px rgba(255,105,180,0.08)',
                  }}
                >
                  <img
                    src={`/stickers/cropped_stickers/${sticker.name}.png`}
                    alt={sticker.name}
                    className="w-12 h-12 object-contain transition-transform duration-200 group-hover:scale-110"
                    style={{
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))',
                      borderRadius: '12px',
                    }}
                    onError={(e) => {
                      console.error(`Failed to load: ${sticker.name}`)
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                  {sticker.name.replace(/_/g, ' ')}
</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ✨ Glitter */}
      {(theme === 'glitter' || theme === 'mixed') && (
        <div>
          <p className="text-sm font-bold text-pink-600 mb-3">✨ Glitter</p>
          <div className="grid grid-cols-5 gap-2">
            {GLITTER_STICKERS.map((s) => (
              <button
                key={s.emoji}
                type="button"
                title={s.name}
                onClick={() => addGlitterSticker(s.emoji, s.name)}
                className="flex flex-col items-center p-2 rounded-2xl transition-all duration-200 hover:scale-110 hover:-translate-y-0.5"
                style={{
                  background: '#fff0f8',
                  border: '1.5px solid #ffd6f0',
                  boxShadow: '0 2px 8px rgba(255,100,200,0.08)',
                }}
              >
                <span className="text-3xl">{s.emoji}</span>
                <span className="text-xs text-gray-400 mt-1">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}