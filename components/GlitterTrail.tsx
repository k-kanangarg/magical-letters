'use client'

import { useEffect, useState } from 'react'

interface Sparkle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  rotation: number
  opacity: number
}

export default function GlitterTrail() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    let id = 0

    const handleMove = (e: MouseEvent) => {
      const sparkle = {
        id: id++,
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 6,
        size: Math.random() * 3 + 2,
        duration: Math.random() * 1 + 1.3,
        rotation: Math.random() * 360,
        opacity: Math.random() * 0.5 + 0.5,
      }

      setSparkles(prev => [...prev.slice(-50), sparkle])

      setTimeout(() => {
        setSparkles(prev =>
          prev.filter(s => s.id !== sparkle.id)
        )
      }, 2200)
    }

    window.addEventListener('mousemove', handleMove)

    return () => {
      window.removeEventListener('mousemove', handleMove)
    }
  }, [])

  return (
    <>
      {sparkles.map(s => (
        <div
          key={s.id}
          className="sparkle-wrapper"
          style={{
            left: `${s.x}px`,
            top: `${s.y}px`,
            animationDuration: `${s.duration}s`,
          }}
        >
          <div
            className="sparkle"
            style={{
              width: `${s.size}px`,
              height: `${s.size}px`,
              transform: `rotate(${s.rotation}deg)`,
              opacity: s.opacity,
            }}
          />
        </div>
      ))}

      <style jsx>{`
        .sparkle-wrapper {
          position: fixed;
          pointer-events: none;
          z-index: 9999;

          animation-name: fall;
          animation-timing-function: ease-out;
          animation-fill-mode: forwards;
        }

        .sparkle {
          position: relative;
          background: rgba(255,255,255,0.95);
          border-radius: 2px;

          box-shadow:
            0 0 4px rgba(255,255,255,0.9),
            0 0 10px rgba(255,255,255,0.55),
            0 0 18px rgba(255,240,255,0.35);
        }

        .sparkle::before,
        .sparkle::after {
          content: '';
          position: absolute;
          background: rgba(205, 150, 55, 0.95);
          border-radius: 999px;
        }

        .sparkle::before {
          width: 1px;
          height: 220%;
          left: 50%;
          top: -60%;
          transform: translateX(-50%);
        }

        .sparkle::after {
          width: 220%;
          height: 1px;
          left: -60%;
          top: 50%;
          transform: translateY(-50%);
        }

        @keyframes fall {
          0% {
            transform: translateY(0px) scale(1);
            opacity: 0;
          }

          15% {
            opacity: 1;
          }

          100% {
            transform: translateY(70px) scale(0.6);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )
}