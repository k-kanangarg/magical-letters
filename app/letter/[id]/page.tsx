'use client'

import { useEffect, useState } from 'react'
import { supabase, Letter } from '@/lib/supabase'
import EnvelopeAnimation from '@/components/EnvelopeAnimation'
import LetterDisplay from '@/components/LetterDisplay'
import { useParams } from 'next/navigation'

export default function LetterPage() {
  const params = useParams()
  const [letter, setLetter] = useState<Letter | null>(null)
  const [showEnvelope, setShowEnvelope] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchLetter() {
      // params is already a plain object with useParams
      const id = params?.id as string
      
      if (!id) {
        setError('No letter ID')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('letters')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        setError('Letter not found 😢')
        setLoading(false)
        return
      }

      setLetter(data)
      setLoading(false)
    }

    fetchLetter()
  }, [params?.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">✨</div>
          <p className="text-xl text-gray-700">Loading your letter...</p>
        </div>
      </div>
    )
  }

  if (error || !letter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100">
        <div className="text-center">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-xl text-gray-700">{error}</p>
        </div>
      </div>
    )
  }

  if (showEnvelope) {
    return <EnvelopeAnimation onOpen={() => setShowEnvelope(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <LetterDisplay letter={letter} />
        
        {/* Share section */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href)
              alert('Link copied! ✨')
            }}
            className="bg-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow text-gray-700 font-medium"
          >
            📋 Copy Link to Share
          </button>
        </div>
      </div>
    </div>
  )
}