import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { SkillsBarChart } from "@/components/charts/bar-chart"
import { AttentionScatterPlot } from "@/components/charts/scatter-plot"
import { StudentRadarChart } from "@/components/charts/radar-chart"

export default function ChartsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="md:ml-64">
        <Header />

        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins)]">
                Analytics Charts
              </h2>
              <p className="text-muted-foreground">
                Interactive visualizations of cognitive skills and performance data
              </p>
            </div>

            <div className="space-y-8">
              {/* Bar Chart */}
              <SkillsBarChart />

              {/* Scatter Plot and Radar Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AttentionScatterPlot />
                <StudentRadarChart />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
