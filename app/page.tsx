import Link from 'next/link'
import GlitterTrail from '@/components/GlitterTrail'
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient from-black-100 via-purple-100 to-blue-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
          ✨ Magical Letters ✨
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Only if you love
        </p>
        <GlitterTrail />
        <Link 
          href="/create"
          className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-lg"
        >
          Create a Letter 💌
        </Link>

        <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto text-4xl">
          <div className="animate-bounce">✉️</div>
          <div className="animate-bounce" style={{animationDelay: '0.1s'}}>✨</div>
          <div className="animate-bounce" style={{animationDelay: '0.2s'}}>🖊</div>
        </div>
      </div>
    </div>
  )
}