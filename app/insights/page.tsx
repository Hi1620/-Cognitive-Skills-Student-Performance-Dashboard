import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { AIInsights } from "@/components/insights/ai-insights"

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins)]">
                AI Insights
              </h2>
              <p className="text-muted-foreground">Intelligent analysis and recommendations based on cognitive data</p>
            </div>

            <AIInsights />
          </div>
        </main>
      </div>
    </div>
  )
}
