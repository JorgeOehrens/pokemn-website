"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigationItems = [
  { name: "Inicio", href: "/" },
  { name: "PokeGrid", href: "/pokegrid" },
  // { name: "Pokédex", href: "/pokedex" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 relative">
                <div className="w-full h-full rounded-full bg-gradient-to-b from-red-500 via-white to-white border-2 border-gray-800 relative">
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-red-500 to-red-600 rounded-t-full"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-b from-gray-100 to-white rounded-b-full"></div>
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 transform -translate-y-0.5"></div>
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white border-2 border-gray-800 rounded-full transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <span className="font-serif font-bold text-xl">Pokédex</span>
            </Link>
          </div>

          <div className="flex space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary-foreground text-primary"
                    : "text-primary-foreground hover:bg-primary-foreground/10",
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
