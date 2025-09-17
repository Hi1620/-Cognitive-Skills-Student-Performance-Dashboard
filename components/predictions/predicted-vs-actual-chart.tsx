"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Scatter, ScatterChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"

interface Student {
  id: number
  name: string
  class: string
  attention: number
  memory: number
  retention: number
  focus: number
  comprehension: number
  reasoning: number
  assessment_score: number
  engagement_time: number
  cluster: number
}

interface PredictedVsActualChartProps {
  students: Student[]
}

function calculatePredictions(students: Student[]) {
  return students.map((student) => {
    // Simple prediction model using weighted cognitive skills
    const predicted = Math.round(
      student.comprehension * 0.3 +
        student.attention * 0.25 +
        student.focus * 0.2 +
        student.retention * 0.15 +
        student.engagement_time * 0.1,
    )

    return {
      actual: student.assessment_score,
      predicted: Math.max(0, Math.min(100, predicted)), // Clamp between 0-100
      name: student.name,
      id: student.id,
    }
  })
}

export function PredictedVsActualChart({ students }: PredictedVsActualChartProps) {
  const data = calculatePredictions(students)

  return (
    <Card className="border-2 border-blue-200 hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          Predicted vs Actual Performance
        </CardTitle>
        <CardDescription>Scatter plot comparing model predictions with actual assessment scores</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            predicted: {
              label: "Predicted Score",
              color: "hsl(var(--chart-1))",
            },
            actual: {
              label: "Actual Score",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[400px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                type="number"
                dataKey="actual"
                name="Actual Score"
                domain={[0, 100]}
                label={{ value: "Actual Assessment Score", position: "insideBottom", offset: -10 }}
              />
              <YAxis
                type="number"
                dataKey="predicted"
                name="Predicted Score"
                domain={[0, 100]}
                label={{ value: "Predicted Score", angle: -90, position: "insideLeft" }}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name, props) => [
                  `${value}`,
                  name === "predicted" ? "Predicted" : "Actual",
                  props.payload?.name ? `Student: ${props.payload.name}` : "",
                ]}
              />

              {/* Perfect prediction line (y = x) */}
              <ReferenceLine
                segment={[
                  { x: 0, y: 0 },
                  { x: 100, y: 100 },
                ]}
                stroke="#ef4444"
                strokeDasharray="5 5"
                strokeWidth={2}
              />

              <Scatter
                dataKey="predicted"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.7}
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                r={6}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Data Points</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-red-500 border-dashed"></div>
            <span>Perfect Prediction Line</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
