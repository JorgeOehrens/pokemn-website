"use client"

import { useEffect, useState } from "react"

interface Pokeball {
  id: number
  x: number
  y: number
  size: number
  speed: number
  direction: number
}

export function FloatingPokeballs() {
  const [pokeballs, setPokeballs] = useState<Pokeball[]>([])

  useEffect(() => {
    // Create initial pokeballs
    const initialPokeballs: Pokeball[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 30 + 20, // 20-50px
      speed: Math.random() * 0.5 + 0.2, // 0.2-0.7
      direction: Math.random() * 360,
    }))

    setPokeballs(initialPokeballs)

    // Animate pokeballs
    const interval = setInterval(() => {
      setPokeballs((prev) =>
        prev.map((ball) => ({
          ...ball,
          x: (ball.x + Math.cos(ball.direction) * ball.speed + 100) % 100,
          y: (ball.y + Math.sin(ball.direction) * ball.speed + 100) % 100,
          direction: ball.direction + (Math.random() - 0.5) * 0.1, // Slight direction change
        })),
      )
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pokeballs.map((ball) => (
        <div
          key={ball.id}
          className="absolute transition-all duration-75 ease-linear opacity-20 hover:opacity-40"
          style={{
            left: `${ball.x}%`,
            top: `${ball.y}%`,
            width: `${ball.size}px`,
            height: `${ball.size}px`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-b from-red-500 via-white to-white border-2 border-gray-800 relative">
            {/* Top red half */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-red-500 to-red-600 rounded-t-full"></div>
            {/* Bottom white half */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-b from-gray-100 to-white rounded-b-full"></div>
            {/* Center line */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 transform -translate-y-0.5"></div>
            {/* Center button */}
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white border-2 border-gray-800 rounded-full transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-white rounded-full"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
