'use client'

import { motion } from 'framer-motion'
import { Letter } from '@/lib/supabase'

interface LetterDisplayProps {
  letter: Letter
  isPreview?: boolean
}

const THEME_STYLES = {
  minecraft: {
    bg: 'bg-gradient-to-b from-sky-400 via-sky-300 to-green-600',
    paper: 'bg-amber-100 border-4 border-amber-800',
    font: 'font-mono',
    headerColor: 'text-green-800',
    accent: 'bg-green-700 text-white',
    pattern: 'minecraft-pattern',
  },
  lego: {
    bg: 'bg-gradient-to-br from-yellow-300 via-red-300 to-blue-300',
    paper: 'bg-white border-4 border-yellow-400',
    font: 'font-bold',
    headerColor: 'text-red-600',
    accent: 'bg-yellow-400 text-gray-800',
    pattern: 'lego-pattern',
  },
  glitter: {
    bg: 'bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300',
    paper: 'bg-gradient-to-br from-pink-50 to-purple-50 border-4 border-pink-300',
    font: 'font-serif italic',
    headerColor: 'text-purple-700',
    accent: 'bg-pink-400 text-white',
    pattern: 'glitter-pattern',
  },
  mixed: {
    bg: 'bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200',
    paper: 'bg-white border-4 border-purple-300',
    font: 'font-sans',
    headerColor: 'text-purple-700',
    accent: 'bg-purple-400 text-white',
    pattern: '',
  },
}

export default function LetterDisplay({ letter, isPreview = false }: LetterDisplayProps) {
  const theme = THEME_STYLES[letter.theme] || THEME_STYLES.mixed

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${theme.bg} rounded-2xl p-4 shadow-2xl`}
    >
      {/* Header bar */}
      <div className={`${theme.accent} rounded-t-xl px-6 py-3 flex items-center justify-between mb-0`}>
        <span className="text-sm font-medium opacity-80">To: {letter.recipient_name}</span>
        <span className="text-lg">
          {letter.theme === 'minecraft' && '⛏️'}
          {letter.theme === 'lego' && '🧱'}
          {letter.theme === 'glitter' && '✨'}
          {letter.theme === 'mixed' && '💌'}
        </span>
      </div>

      {/* Letter Paper */}
      <div className={`${theme.paper} rounded-b-xl shadow-inner p-8 relative overflow-hidden min-h-64`}>

        {/* Minecraft grass top decoration */}
        {letter.theme === 'minecraft' && (
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-green-500 via-green-400 to-green-600 opacity-80" />
        )}

        {/* LEGO stud pattern decoration */}
        {letter.theme === 'lego' && (
          <div className="absolute top-2 right-2 grid grid-cols-4 gap-1 opacity-20">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-3 h-3 rounded-full bg-yellow-500 border border-yellow-600" />
            ))}
          </div>
        )}

        {/* Glitter sparkles */}
        {letter.theme === 'glitter' && !isPreview && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-sm"
                style={{
                  left: `${Math.random() * 90}%`,
                  top: `${Math.random() * 90}%`,
                }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
              >
                ✨
              </motion.div>
            ))}
          </div>
        )}

        {/* Greeting */}
        <h2 className={`text-2xl font-bold mb-4 ${theme.headerColor} ${theme.font}`}>
          Dear {letter.recipient_name},
        </h2>

        {/* Message */}
        <p className={`${theme.font} text-gray-700 whitespace-pre-wrap leading-relaxed text-lg mb-8`}>
          {letter.message}
        </p>

        {/* Signature */}
        <div className="text-right mt-6 border-t border-gray-200 pt-4">
          <p className="text-gray-500 text-sm">With love,</p>
          <p className={`text-xl font-bold ${theme.headerColor} ${theme.font}`}>
            {letter.sender_name} 💝
          </p>
        </div>

        {/* Stickers */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Stickers */}
{letter.stickers && letter.stickers.map((sticker, idx) => (
  <motion.div
    key={idx}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: idx * 0.1 + 0.3, type: 'spring' }}
    className="absolute pointer-events-none"
    style={{
      left: sticker.x,
      top: sticker.y,
      width: sticker.size || 80,
      height: sticker.size || 80,
    }}
  >
    {sticker.src ? (
      <img
        src={sticker.src}
        alt={sticker.name || ''}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          imageRendering: sticker.type === 'minecraft' ? 'pixelated' : 'auto',
          filter: !sticker.noBg ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
        }}
      />
    ) : (
      <span style={{ fontSize: sticker.size ? sticker.size * 0.7 : 32 }}>
        {sticker.emoji}
      </span>
    )}
  </motion.div>
))}
        </div>
      </div>
    </motion.div>
  )
}