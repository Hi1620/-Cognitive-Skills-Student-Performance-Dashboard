import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { OverviewStats } from "@/components/overview-stats"
import { QuickInsights } from "@/components/quick-insights"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins)]">
                Dashboard Overview
              </h2>
              <p className="text-muted-foreground">Monitor student cognitive skills and academic performance metrics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <OverviewStats />
              </div>
              <div className="lg:col-span-1">
                <QuickInsights />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
