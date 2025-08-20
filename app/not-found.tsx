import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="mb-8">
            <img src="/placeholder.svg?height=200&width=200" alt="Pokemon not found" className="mx-auto rounded-lg" />
          </div>
          <h1 className="font-serif font-bold text-4xl text-foreground mb-4">Pokemon Not Found</h1>
          <p className="text-muted-foreground text-lg mb-8">
            The Pokemon you are looking for does not exist or could not be found.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link href="/pokegrid">Browse Pokemon Grid</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/pokedex">Search Pokedex</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
