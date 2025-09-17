import { Brain, BookOpen } from "lucide-react"

export function Header() {
  return (
    <header className="bg-card border-b border-border glass-effect sticky top-0 z-20">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gradient-secondary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-foreground font-[family-name:var(--font-poppins)]">
            Cognitive Skills & Performance
          </h1>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Brain className="w-4 h-4" />
          <span>Academic Analytics</span>
        </div>
      </div>
    </header>
  )
}
