"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const interestLinks = [
  {
    title: "LinkedIn",
    description: "Perfil profesional y experiencia laboral",
    url: "https://www.linkedin.com/in/jorge-oehrens",
    icon: "🔗"
  },
  {
    title: "GitHub",
    description: "Proyectos y contribuciones de código",
    url: "https://github.com/JorgeOehrens",
    icon: "💻"
  },
  {
    title: "Portfolio",
    description: "Colección de proyectos y trabajos realizados",
    url: "https://jorgeoehrens.dev",
    icon: "📂"
  }
]

export function InterestLinks() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif font-bold text-3xl text-center mb-12">Links de Interés</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {interestLinks.map((link) => (
            <Card 
              key={link.title}
              className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <Link 
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center group"
                >
                  <div className="text-4xl mb-4">{link.icon}</div>
                  <h3 className="font-serif font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
