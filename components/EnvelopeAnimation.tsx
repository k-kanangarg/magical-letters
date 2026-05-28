'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface EnvelopeAnimationProps {
  onOpen: () => void
}

export default function EnvelopeAnimation({ onOpen }: EnvelopeAnimationProps) {
  const [isOpening, setIsOpening] = useState(false)

  const handleClick = () => {
    setIsOpening(true)
    setTimeout(() => {
      onOpen()
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      <div className="text-center">
        
        {!isOpening ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="cursor-pointer"
            onClick={handleClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-9xl mb-4 animate-bounce">
              💌
            </div>
            <p className="text-2xl font-semibold text-gray-700 mb-2">
              You have a letter!
            </p>
            <p className="text-gray-600">
              Click to open ✨
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 1 }}
            animate={{ 
              scale: [1, 1.2, 0.8, 20],
              opacity: [1, 1, 1, 0]
            }}
            transition={{ duration: 1.5 }}
          >
            <div className="text-9xl">
              💌
            </div>
          </motion.div>
        )}

        {/* Floating sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-3xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}