import LetterForm from '@/components/LetterForm'

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">
          Create Your Magical Letter ✨
        </h1>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <LetterForm />
        </div>
      </div>
    </div>
  )
}