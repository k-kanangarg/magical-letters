'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, Sticker, Letter } from '@/lib/supabase'
import StickerPicker from './StickerPicker'
import StickerCanvas from './StickerCanvas'
import LetterDisplay from './LetterDisplay'

type Theme = 'mixed' | 'minecraft' | 'lego' | 'glitter'

const THEME_CONFIG = {
  minecraft: {
    label: '🎮 Minecraft',
    bg: 'bg-green-700',
    text: 'text-white',
    preview: 'bg-gradient-to-b from-blue-400 to-blue-600',
  },
  lego: {
    label: '🧱 LEGO',
    bg: 'bg-yellow-400',
    text: 'text-gray-800',
    preview: 'bg-gradient-to-b from-yellow-200 to-red-200',
  },
  glitter: {
    label: '✨ Glitter',
    bg: 'bg-pink-400',
    text: 'text-white',
    preview: 'bg-gradient-to-b from-pink-200 to-purple-200',
  },
  mixed: {
    label: '🌈 Mixed',
    bg: 'bg-purple-400',
    text: 'text-white',
    preview: 'bg-gradient-to-b from-pink-100 to-blue-100',
  },
}

export default function LetterForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    senderName: '',
    recipientName: '',
    message: '',
    theme: 'mixed' as Theme,
  })
  const [stickers, setStickers] = useState<Sticker[]>([])
  const [loading, setLoading] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const generateId = () => Math.random().toString(36).substring(2, 9)

  const handleSubmit = async () => {
    if (!formData.senderName || !formData.recipientName || !formData.message) {
      alert('Please fill in all fields!')
      return
    }
    setLoading(true)
    const letterId = generateId()
    const { error } = await supabase.from('letters').insert([{
      id: letterId,
      sender_name: formData.senderName,
      recipient_name: formData.recipientName,
      message: formData.message,
      theme: formData.theme,
      stickers,
    }])

    if (error) {
      alert('Error creating letter: ' + error.message)
      setLoading(false)
      return
    }
    router.push(`/letter/${letterId}`)
  }

  const previewLetter = {
    id: 'preview',
    sender_name: formData.senderName || 'Your Name',
    recipient_name: formData.recipientName || "Friend's Name",
    message: formData.message || 'Your message will appear here...',
    theme: formData.theme,
    stickers,
    created_at: new Date().toISOString(),
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Preview ✨</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <LetterDisplay letter={previewLetter} isPreview />
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setShowPreview(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50"
              >
                Keep Editing
              </button>
              <button
                onClick={() => { setShowPreview(false); handleSubmit() }}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg font-semibold disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Letter 💌'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sender Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
        <input
          type="text"
          required
          value={formData.senderName}
          onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
          placeholder="Your name..."
        />
      </div>

      {/* Recipient */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
        <input
          type="text"
          required
          value={formData.recipientName}
          onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
          placeholder="Friend's name..."
        />
      </div>

      {/* Theme Picker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
        <div className="grid grid-cols-4 gap-2">
          {(Object.keys(THEME_CONFIG) as Theme[]).map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => setFormData({ ...formData, theme })}
              className={`py-3 px-2 rounded-xl border-2 transition-all font-medium text-sm
                ${formData.theme === theme
                  ? `${THEME_CONFIG[theme].bg} ${THEME_CONFIG[theme].text} border-transparent scale-105 shadow-lg`
                  : 'border-gray-200 hover:border-purple-300 text-gray-700'
                }`}
            >
              {THEME_CONFIG[theme].label}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
        <textarea
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none"
          placeholder="Write something magical..."
        />
      </div>

      {/* Sticker Canvas */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Sticker Board 🎨
        </label>
        <StickerCanvas stickers={stickers} setStickers={setStickers} />
      </div>

      {/* Sticker Picker */}
      <div className="border-2 border-dashed border-purple-200 rounded-xl p-4 bg-purple-50">
        <StickerPicker stickers={stickers} setStickers={setStickers} theme={formData.theme} />
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setShowPreview(true)}
          className="flex-1 border-2 border-purple-400 text-purple-600 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-colors"
        >
          👁️ Preview
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform disabled:opacity-50 shadow-lg"
        >
          {loading ? 'Creating...' : 'Create Letter ✨'}
        </button>
      </div>
    </div>
  )
}